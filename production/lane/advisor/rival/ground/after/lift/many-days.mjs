// Sixty pairs of evenings by the ten kinds of player (and, with 'whole', the same with no window put in): does Thursday run,
// does anybody say again what he said, stand in two places, know what he cannot, name the wrong day; how much happens.
import { pair, D } from './pair.mjs'; import { KIND_NAMES } from '../../check/players.mjs';
import { whereIs } from '../../rules/stage.js'; import { chain } from '../../rules/minds.js'; import { numbersOn } from '../../rules/push.js'; import { whole as all } from '../../rules/days.js'; import { restsOnIt } from '../../rules/breakins.js';
const whole = process.argv[2] === 'whole', full = process.argv.includes('full'), LINE = {}; for (const w in D.words.lines) for (const l of D.words.lines[w]) LINE[l.id] = l;
const T = {}, inc = (k, n) => (T[k] = (T[k] || 0) + (n === undefined ? 1 : n)), L = {}, li = (g, k) => { (L[g] = L[g] || {})[k] = (L[g][k] || 0) + 1; };
const N = numbersOn({ day: 1 }, D), WRONG = /\b(wednesday|thursday|friday|saturday|tomorrow|yesterday|last night)\b/i;
for (const k of KIND_NAMES) for (let s = 1; s <= 6; s++) {
  let p; try { p = pair(k, s, whole ? { whole: true } : {}); } catch (e) { inc('broke down'); li('broke down', k + s + ' ' + e.stack.split('\n').slice(0, 3).join('|').replace(/file:\S*\//g, '')); continue; }
  const { a, b, from } = p; inc('pairs'); if (a.S.did.broke) inc('window put in on Wednesday'); if (!b) { inc('Wednesday not over'); continue; }
  if (b.stuck) { inc('Thursday stuck'); li('stuck', k + s + b.stuck); }
  const wedIds = {}, wedText = {}; const look = (log, day, first) => {
    const n = { said: 0, standin: 0, opened: 0, silent: 0, mins: 0 }; let lastMin = day ? 1035 : 1020, big = 0, S0 = null;
    for (const [i, l] of log.entries()) for (const [j, o] of l.out.entries()) {
      if (o.do === 'say' && o.who !== 'frank') {
        n.said++; const d = !!LINE[o.line]; if (!d) n.standin++;
        if (!day) { wedIds[o.line] = 1; wedText[o.text] = 1; } else if (d) {
          if (wedIds[o.line]) { if (LINE[o.line].r) inc('Thu: a line said again that may be'); else { inc('Thu: SAID AGAIN'); li('said again', o.line + ': ' + o.text.slice(0, 90)); } }
          const w = o.text.match(WRONG); if (w) { inc('Thu: names a day'); li('names a day', o.line + ': ' + o.text.slice(0, 140)); }
          if (/window|glass|boards?\b|watch\b|statement|signed|constable|brick/i.test(o.text) && !b.S.did.broke) li('speaks of it', o.line + ': ' + o.text.slice(0, 200));
          if (restsOnIt(D, LINE[o.line]) && !b.S.did.broke) { inc('Thu: rests on a window, none broken'); }
          li('thu lines', o.line.replace(/\.\d+$/, ''));
        }
      }
      if (o.do === 'talk' && o.open) { n.opened++; if (!l.out.slice(j).some((q) => q.do === 'say' && q.who === o.who)) { n.silent++; if (day) li('silent', o.who + ' ' + o.mode); } if (day) li('talks', o.who + ' ' + o.mode); }
    }
    for (const x in n) inc((day ? 'Thu ' : 'Wed ') + x, n[x]);
  };
  look(a.log, 0); look([{ out: from.out }].concat(b.log.slice(1)), 1);
  for (const f of b.S.faults) { inc('Thu faults'); li('faults', JSON.stringify(f)); } inc('Wed faults', a.S.faults.length);
  const V = all(b.S); for (const w in V.holds) for (const h of V.holds[w]) { inc('Thu: holds looked at'); if (!chain(V, w, h.id).ok) { inc('Thu: holds with no way back'); li('no way back', k + s + ' ' + w + ' ' + h.kind + ' ' + h.how + (h.from ? ' from ' + h.from : '')); } }
  for (const h of b.S.heads) { inc('heads set'); inc('heads: ' + (h.state === 'done' ? 'faced or missed' : 'never came: ' + h.state)); li('heads', h.way + ': ' + h.outcome); li('who', h.who + ' ' + h.way); }
  li('heads an evening', (a.S.did.broke ? 'window' : 'no window') + ' ' + b.S.heads.filter((h) => !h.turned).length);
  if (b.S.sums[0].paid) inc('men paid'); for (const w of D.days.men) if (b.S.people[w].gone) inc(w + ' left'); for (const m of b.S.missing) li('wanted, and gone', m);
  li('end purse', Math.round(b.S.frank.pence / 500) * 5 + ' pounds'); inc('entries with a cause', b.S.ledger.filter((l) => l.because && l.because.length).length); inc('Thu moments', b.S.moments.length); inc('Wed moments', a.S.moments.length);
  if (b.S.did.broke) inc('window put in on Thursday');
}
console.log(Object.entries(T).map((x) => x.join(': ')).join('\n')); for (const g of Object.keys(L)) if (full || !['thu lines'].includes(g)) console.log('\n' + g + ' (' + Object.keys(L[g]).length + ')\n' + Object.entries(L[g]).sort((a, b) => b[1] - a[1]).slice(0, full ? 400 : 14).map((x) => '  ' + x[1] + ' x ' + x[0]).join('\n'));
