// The gate for live talk. A made-up answer passes only when everything it claims is something its speaker holds this
// minute, or has always known. It is a net: it looks for claims by their words (words/claims.json) and asks the same
// tokens the written lines ask. What fails is thrown out and the written line is said instead.
import { tokens, fits, clockWords, sumWords } from './stage.js';
import { heldBy } from './minds.js';
import { plain } from './hear.js';

const sentences = (text) => text.split(/(?<=[.?!])\s+/).filter((s) => s.trim());
const saysAny = (s, list) => list.some((w) => s.includes(' ' + w + ' '));
// Figures as numbers, spoken or written.
export function figuresIn(text, D) {
  const N = D.words.phrases.numbers, s = plain(text.replace(/-/g, ' ')).split(' '), out = [];
  for (let i = 0; i < s.length; i++) {
    let n = /^[0-9]+$/.test(s[i]) ? Number(s[i]) : N.indexOf(s[i]);
    if (n < 0 && D.words.claims.tens[s[i]]) n = D.words.claims.tens[s[i]];
    if (n > 0 && D.words.claims.tens[s[i]] && N.indexOf(s[i + 1]) > 0 && N.indexOf(s[i + 1]) < N.indexOf('ten')) n += N.indexOf(s[i + 1]);
    if (n > N.indexOf('twenty') && N.indexOf(s[i + 1]) > 0 && n % N.indexOf('ten')) i += 1; // twenty and six are one figure
    if (n > 0) out.push(n);
  }
  return out;
}
// Names in a text: every word with a capital that does not merely open a sentence, and every known name.
function namesIn(text, D) {
  const C = D.words.claims, out = [];
  for (const s of sentences(text)) {
    const words = s.replace(/["'(]/g, ' ').split(/\s+/).filter(Boolean);
    words.forEach((w, i) => {
      const bare = w.replace(/[^A-Za-z]/g, ''), low = bare.toLowerCase();
      if (!bare || bare === 'I' || C.opens.includes(low)) return;
      if (/^[A-Z]/.test(bare) && (i > 0 || C.names.includes(low))) out.push(low.endsWith('s') && C.names.includes(low.slice(0, -1)) ? low.slice(0, -1) : low);
    });
  }
  return out;
}
// What this person may say without having learnt it tonight: whatever his own written lines say that is true now.
function standing(X, who) {
  const T = tokens(X, who), D = X.D, names = {}, figures = {};
  for (const l of D.words.lines[who]) {
    if (!fits(l.if, T) || !fits(l.c, T)) continue;
    for (const n of namesIn(l.t, D)) names[n] = true;
    for (const n of figuresIn(l.t, D)) figures[n] = true;
  }
  for (const n of D.words.claims.everybody) names[n] = true;
  return { T, names, figures };
}
export function gate(S, D, who, text) {
  const X = { S, D, N: D.numbers, out: [] }, C = D.words.claims, no = (why, what) => ({ ok: false, why, what });
  let t = String(text || '').trim();
  const flat = plain(t);
  if (!t) return no('empty', '');
  if (t.split(/\s+/).length > D.numbers.talk.longestWords) return no('too long', '');
  for (const w of C.marks) if (t.includes(w)) return no('a mark of machine writing', w);
  for (const w of C.never) if (flat.includes(' ' + w + ' ')) return no('never said in this town', w);
  for (const w of C.neverBy[who] || []) if (flat.includes(' ' + w + ' ')) return no('never said by ' + who, w);
  const K = standing(X, who), T = K.T;
  // his own words given back are his, whatever is in them
  if (S.want.words && T['k:want']) t = t.split(S.want.words).join('');
  if (S.want.message && T['k:message']) t = t.split(S.want.message).join('');
  if (S.count && S.count.teller === who) for (const p of [S.count.purse, S.count.purse - D.numbers.money.rent, S.frank.pence, D.numbers.money.rent - S.frank.pence, S.frank.pence - D.numbers.money.rent, S.count.short]) if (p > 0) for (const n of figuresIn(sumWords(p, D), D)) K.figures[n] = true;
  // what he holds tonight brings its own names, hours and sums with it
  for (const h of heldBy(S, who)) {
    const ev = S.events.find((e) => e.id === h.ev);
    for (const id of [ev.on, h.from, h.slots.of, h.how === 'told' || h.how === 'guess' ? h.by : null]) if (id && D.people[id]) for (const w of plain(D.people[id].name).trim().split(' ')) K.names[w] = true;
    for (const n of figuresIn(clockWords(ev.min, D), D)) K.figures[n] = true;
    if (typeof h.slots.sum === 'number') K.figures[Math.round(h.slots.sum / D.numbers.money.pound)] = true;
    if (h.kind === 'want' && h.slots.words) for (const n of namesIn(h.slots.words, D)) K.names[n] = true;
  }
  for (const n of figuresIn(clockWords(S.min, D), D)) K.figures[n] = true;
  for (const s of sentences(t)) {
    const p = plain(s) + '|' + plain(s.replace(/['\u2019]s\b/g, '')), asks = s.trim().endsWith('?');
    for (const c of C.claims) {
      if (!c.words.every((g) => saysAny(p, g))) continue;
      if (c.unless && saysAny(p, c.unless)) continue;
      if (asks && c.askable) continue;
      if (!fits(c.needs, T)) return no('claims what he does not hold: ' + c.id, s.trim());
    }
    for (const c of C.decides) if (c.words.every((g) => saysAny(p, g)) && !fits(c.needs, T)) return no('decides what the rules decide: ' + c.id, s.trim());
  }
  for (const n of namesIn(t, D)) if (!K.names[n]) return no('a name he does not have', n);
  for (const n of figuresIn(t, D)) if (n > D.numbers.talk.smallFigures && !K.figures[n]) return no('a figure he does not have', String(n));
  return { ok: true };
}
// The sheet for live talk: what this person knows this minute, what is settled in his mind and not to be talked away,
// what he has just said, and how he is.
export function sheet(S, D, who) {
  const P = D.words.sheets[who], C = D.words.claims, K = C.knows, X = { S, D, N: D.numbers, out: [] }, T = tokens(X, who), knows = [], decided = [];
  const nm = (id) => (id === 'frank' ? 'Frank Nowak' : (D.people[id] && D.people[id].name) || D.words.phrases.names[id] || 'somebody');
  for (const h of heldBy(S, who)) {
    const ev = S.events.find((e) => e.id === h.ev), say = K[h.kind];
    if (!say) continue;
    const doer = !h.by ? (h.rung > 1 ? 'a man in a dark jacket' : 'somebody') : h.sure >= D.numbers.sure.nameHoldsFrom || h.how === 'party' ? nm(h.by) : h.by === 'frank' ? 'somebody from Mickey\'s' : 'some man';
    const how = { saw: 'saw it', heard: 'heard it', found: 'came on it afterwards', party: 'was there', told: 'had it from ' + (h.from ? nm(h.from) : 'somebody'), guess: 'only thinks so' }[h.how];
    const fill = { doer, on: nm(ev.on), of: nm(h.slots.of), how: D.words.phrases.how[h.slots.how] || '', took: D.words.phrases.took[h.slots.took] || C.tookUnknown, when: h.slots.when === 'small hours' ? C.smallHours : D.words.phrases.about + ' ' + clockWords(typeof h.slots.when === 'number' ? h.slots.when : ev.min, D), hit: h.slots.hit || '', words: h.slots.words && h.slots.words !== 'gist' ? h.slots.words : D.words.phrases.want[h.slots.kind] || '' };
    const line = say.replace(/\{([a-z]+)\}/g, (_, k) => fill[k] || '').replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1') + ' (' + how + (h.sure < D.numbers.sure.nameHoldsFrom ? ', and is not sure' : '') + ')';
    if (!knows.includes(line)) knows.push(line);
  }
  for (const d of C.decided) if ((!d.who || d.who.includes(who)) && fits(d.if, T)) decided.push(d.t.replace('{short}', sumWords(Math.max(0, D.numbers.money.rent - S.frank.pence), D)));
  const lately = Object.keys(S.said).filter((id) => id.startsWith(who + '.') && S.min - S.said[id] < 1).map((id) => D.words.lines[who].find((l) => l.id === id)).filter(Boolean).map((l) => l.t);
  return { who, name: D.people[who].name, callsHim: D.people[who].callsHim, now: clockWords(S.min, D), knows, decided, lately, wants: P.wants, hides: P.hides, speaks: P.speaks, never: P.never, mood: ['afraid', 'liked', 'sore', 'paid'].filter((k) => T[k]) };
}
