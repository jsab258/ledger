// The gate for live talk. A made-up answer passes only when everything it claims is something its speaker holds this
// minute, or has always known. It is a net: it looks for claims by their words (words/claims.json) and asks the same
// tokens the written lines ask. What fails is thrown out and the written line is said instead.
import { tokens, fits, filled, clockWords, sumWords, retold } from './stage.js';
import { heldBy } from './minds.js';
import { plain, rootOf } from './hear.js';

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
// The hours in a text: "a quarter to nine", "about eight o'clock", "by ten". Each comes back as the clock would say it.
export function clocksIn(text, D) {
  const P = D.words.phrases.clock, p = plain(text.replace(/-/g, ' ')), out = [];
  for (const h of P.hours) {
    let bare = D.words.claims.beforeHour.some((w) => p.includes(' ' + w + ' ' + h + ' ')) && !D.words.claims.afterHour.some((w) => p.includes(' ' + h + ' ' + w + ' '));
    for (const part of P.parts) {
      const said = plain(part.replace('#', h).replace(/-/g, ' ')).trim(), short = said.startsWith('a ') ? said.slice('a '.length) : said;
      if (p.includes(' ' + said + ' ') || p.includes(' ' + short + ' ')) { if (part !== P.parts[0]) bare = false; out.push(part.replace('#', h)); }
    }
    if (bare) out.push(P.parts[0].replace('#', h));
  }
  // twenty-five past is not five past
  return out.filter((c) => !out.some((o) => o !== c && o.endsWith('-' + c)));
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
  const T = tokens(X, who), D = X.D, names = {}, figures = {}, may = [], tales = [], Y = Object.assign({}, X, { S: Object.assign({}, X.S, { faults: [] }) });
  const own = {};
  const P = D.words.phrases, told = D.words.lines[who].map((l) => l.t).concat(...[P.how, P.took, P.man, P.hit, P.want, P.blow].map((o) => Object.keys(o).map((k) => o[k])), P.clock.parts, P.alot, X.S.want.words || '', X.S.want.message || '');
  for (const t of told) for (const w of plain(t).trim().split(' ')) own[rootOf(w, D.numbers)] = true;
  for (const l of D.words.lines[who]) {
    if (X.S.min - X.S.said[l.id] < 1) may.push(filled(Y, who, l.t)); // said this minute
    if (!fits(l.if, T) || !fits(l.c, T)) continue;
    may.push(filled(Y, who, l.t));
    if (!D.words.claims.smallBeats.some((b) => l.b === b || l.b.endsWith('.' + b))) tales.push(may[may.length - 1]); // a joke, or a word about the weather, lends its words to no tale
    for (const n of namesIn(l.t, D)) names[n] = true;
    for (const n of figuresIn(l.t, D)) figures[n] = true;
  }
  for (const n of D.words.claims.everybody) names[n] = true;
  return { T, names, figures, may, tales, own };
}
// Names without what hangs on them: Danny's, Danny'll, Danny'd are Danny.
const bareOf = (t) => t.replace(/([A-Z][a-z]+)['\u2019](s|ll|d|re|ve)\b/g, (_, n) => n);
// Words he never uses in any written line and that are not everybody's.
function strangeIn(s, D, who, K) {
  const C = D.words.claims;
  return plain(bareOf(s)).trim().split(' ').filter((w) => w && !/^[0-9]+$/.test(w) && !C.smallWords.includes(w) && !C.plainWords.includes(w) && !C.plainWords.includes(rootOf(w, D.numbers)) && !C.names.includes(w) && !C.opens.includes(w) && !C.events.includes(w) && !C.events.includes(rootOf(w, D.numbers)) && !C.softWords.includes(w) && !K.own[rootOf(w, D.numbers)] && !D.words.phrases.numbers.includes(w));
}
// The words in a sentence that make it news: what happens, to whom, for how much. Without one it claims nothing.
function newsIn(text, D) {
  const C = D.words.claims, out = {};
  for (const w of plain(bareOf(text)).trim().split(' ')) {
    if (C.smallWords.includes(w)) continue;
    const r = rootOf(w, D.numbers);
    if (C.events.includes(w) || C.events.includes(r) || (C.names.includes(w) && w !== 'nowak' && w !== 'frank')) out[r] = !(C.softWords.includes(w) || C.softWords.includes(r));
  }
  const list = Object.keys(out);
  return list.some((r) => out[r]) ? list : []; // knowing, saying and seeing are no news until there is a somebody or a something in it
}
// Is there one thing he may say, or one he holds, that has these names in it and most of the rest of the news?
function given(news, may, share, D) {
  const C = D.words.claims, named = news.filter((n) => C.names.includes(n)), rest = news.filter((n) => !C.names.includes(n));
  return may.some((t) => {
    const words = plain(bareOf(t)).trim().split(' ').map((w) => rootOf(w, D.numbers));
    return named.every((n) => words.includes(n)) && rest.filter((n) => words.includes(n)).length >= share * rest.length;
  });
}
// Is it a tale: something that was, or something about somebody else? Then most of its words must stand together in one
// thing he may say. A key under a drawer is nothing to a list of claims, and it would still be a lie.
// Rita Welburn is one word of news, not two.
const surname = (w, before, D) => !!before && D.words.claims.names.includes(w) && Object.keys(D.people).some((id) => D.people[id].name && plain(D.people[id].name).trim() === before + ' ' + w);
function untold(s, who, may, tales, D) {
  const C = D.words.claims, words = plain(bareOf(s)).trim().split(' '), others = namesIn(s, D).filter((n) => !plain(D.people[who].name).includes(' ' + n + ' ') && !C.callsHim.includes(n));
  if (!others.length && !words.some((w) => C.wasWords.includes(w) || (w.endsWith('ed') && w.length > D.numbers.talk.read.rootLongerThan && !C.plainWords.includes(w)))) return null;
  const ofHimself = !others.length && !words.some((w) => C.others.includes(w)); // of himself alone: hearing and saying are no tale
  const own = plain(D.people[who].name).trim().split(' '), meat = words.filter((w, i) => w && !C.smallWords.includes(w) && !C.callsHim.includes(w) && !own.includes(w) && !(C.softWords.includes(w) && ofHimself) && words.indexOf(w) === i && !surname(w, words[i - 1], D)).map((w) => rootOf(w, D.numbers));
  if (meat.length < 1 + 1) return null;
  const inWords = (list) => list.map((t) => plain(bareOf(t)).trim().split(' ').map((w) => rootOf(w, D.numbers))), his = inWords(may), told = inWords(tales);
  if (his.some((l) => meat.filter((w) => l.includes(w)).length >= D.numbers.talk.gateSays * meat.length)) return null;
  // or he says it in words that are every one of them in what he may say now, about nobody but the two of them
  return !others.length && meat.every((w) => told.some((l) => l.includes(w))) ? null : meat.join(' ');
}
// Who does what: a name and the doing straight after it. Whoever says "Danny knows" must have been given Danny knowing.
function doingsIn(text, D) {
  const C = D.words.claims, words = plain(bareOf(text)).trim().split(' '), out = [];
  for (let i = 0; i + 1 < words.length; i++) {
    const r = rootOf(words[i + 1], D.numbers);
    if (C.names.includes(words[i]) && !C.names.includes(words[i + 1]) && !C.things.includes(words[i + 1]) && !C.smallWords.includes(words[i + 1]) && (C.events.includes(words[i + 1]) || C.events.includes(r) || C.softWords.includes(words[i + 1]) || C.softWords.includes(r))) out.push(words[i] + ' ' + r);
  }
  return out;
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
  if (S.want.words && T['k:want']) {
    const his = [S.want.words, retold(S.want.words, D)].concat(heldBy(S, who).filter((h) => h.kind === 'want' && h.slots.words).map((h) => h.slots.words));
    for (const w of his.map((x) => x.replace(/[.\s]+$/, ''))) if (w) t = t.split(w).join('');
  }
  if (S.want.message && T['k:message']) t = t.split(S.want.message).join('');
  for (const h of heldBy(S, who)) if (h.kind === 'threat' && h.slots.words) t = t.split(h.slots.words.replace(/[.\s]+$/, '')).join('').split(h.slots.words.split(/[.?!]/)[0].trim()).join('');
  const counts = []; // what lies on the counter is there to be counted
  if (S.count && S.count.teller === who) for (const p of [S.count.purse, S.count.purse - D.numbers.money.rent, S.frank.pence, D.numbers.money.rent - S.frank.pence, S.frank.pence - D.numbers.money.rent, S.count.short]) if (p > 0) {
    for (const n of figuresIn(sumWords(p, D), D)) K.figures[n] = true;
    counts.push(sumWords(p, D), sumWords(p, D).replace(/^./, (c) => c.toUpperCase()));
  }
  // what he holds tonight brings its own names, hours and sums with it
  for (const h of heldBy(S, who)) {
    const ev = S.events.find((e) => e.id === h.ev);
    for (const id of [ev.on, h.from, h.slots.of, h.how === 'told' || h.how === 'guess' ? h.by : null]) if (id && D.people[id]) for (const w of plain(D.people[id].name).trim().split(' ')) K.names[w] = true;
    for (const n of figuresIn(clockWords(ev.min, D), D)) K.figures[n] = true;
    if (typeof h.slots.sum === 'number') K.figures[Math.round(h.slots.sum / D.numbers.money.pound)] = true;
    if (h.kind === 'want' && h.slots.words) for (const n of namesIn(h.slots.words, D)) K.names[n] = true;
  }
  for (const n of figuresIn(clockWords(S.min, D), D)) K.figures[n] = true;
  const hours = {};
  for (const t of K.may) for (const c of clocksIn(t, D)) hours[c] = true;
  for (const h of heldBy(S, who)) hours[clockWords(typeof h.slots.when === 'number' ? h.slots.when : S.events.find((e) => e.id === h.ev).min, D)] = true;
  hours[clockWords(S.min, D)] = true;
  for (const c of clocksIn(t, D)) if (!hours[c]) return no('an hour nobody gave him', c);
  const page = sheet(S, D, who), may = K.may.concat(page.knows, page.decided);
  for (const g of counts) t = t.split(g).join('');
  for (const s of sentences(t)) {
    let known = false;
    const p = plain(s) + '|' + plain(s.replace(/['\u2019]s\b/g, '')), asks = s.trim().endsWith('?');
    for (const c of C.claims) {
      if (!c.words.every((g) => saysAny(p, g))) continue;
      if (c.unless && saysAny(p, c.unless)) continue;
      if (asks && c.askable) continue;
      if (!fits(c.needs, T)) return no('claims what he does not hold: ' + c.id, s.trim());
      if (!c.onlyStops) known = true; // what stops a lie need not vouch for the rest of the sentence
    }
    for (const c of C.decides) if (c.words.every((g) => saysAny(p, g)) && !fits(c.needs, T)) return no('decides what the rules decide: ' + c.id, s.trim());
    // about somebody, or about him, in words this person never has: nobody gave him that either
    const strange = strangeIn(s, D, who, K);
    if (!known && strange.length && (namesIn(s, D).length || C.aboutHim.some((w) => p.includes(' ' + w + ' ')))) return no('not in his words: ' + strange[0], s.trim());
    if (!known && !asks) {
      if (!may.done) { may.done = {}; for (const m of may) for (const d of doingsIn(m, D)) may.done[d] = true; }
      for (const d of doingsIn(s, D)) if (!may.done[d]) return no('a doing nobody gave him: ' + d, s.trim());
    }
    const tale = !known && !asks ? untold(s, who, may, K.tales.concat(page.knows, page.decided), D) : null;
    if (tale) return no('a tale nobody gave him: ' + tale, s.trim());
    // nothing above knows this sentence. If there is news in it, he must have been given it
    const news = newsIn(s, D);
    if (!known && news.length && !given(news, may, asks ? D.numbers.talk.gateAsks : D.numbers.talk.gateSays, D)) return no('news nobody gave him', s.trim());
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
    const ev = S.events.find((e) => e.id === h.ev), say = h.how === 'guess' && h.kind === 'window' ? K[h.by ? 'guess' : 'guess:either'] : K[h.kind + ':' + (h.slots.how || ev.what)] || K[h.kind];
    if (!say) continue;
    const doer = !h.by ? (h.rung > 1 ? 'a man in a dark jacket' : 'somebody') : h.sure >= D.numbers.sure.nameHoldsFrom || h.how === 'party' ? nm(h.by) : h.by === 'frank' ? 'somebody from Mickey\'s' : 'some man';
    const how = { saw: 'saw it', heard: 'heard it', found: 'came on it afterwards', party: 'was there', told: 'had it from ' + (h.from ? nm(h.from) : 'somebody'), guess: 'only thinks so' }[h.how];
    const fill = { doer, on: nm(ev.on), of: nm(h.slots.of), how: D.words.phrases.how[h.slots.how] || '', took: D.words.phrases.took[h.slots.took] || C.tookUnknown, when: h.slots.when === 'small hours' ? C.smallHours : D.words.phrases.about + ' ' + clockWords(typeof h.slots.when === 'number' ? h.slots.when : ev.min, D), hit: h.slots.hit || '', words: h.slots.words && h.slots.words !== 'gist' ? h.slots.words : D.words.phrases.want[h.slots.kind] || '' };
    const line = say.replace(/\{([a-z]+)\}/g, (_, k) => fill[k] || '').replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1').replace(/\.\.$/, '.') + (h.how === 'guess' ? '' : ' (' + how + (h.sure < D.numbers.sure.nameHoldsFrom ? ', and is not sure' : '') + ')');
    if (!knows.includes(line)) knows.push(line);
  }
  for (const d of C.decided) if ((!d.who || d.who.includes(who)) && fits(d.if, T)) decided.push(d.t.replace('{short}', sumWords(Math.max(0, D.numbers.money.rent - S.frank.pence), D)));
  const lately = Object.keys(S.said).filter((id) => id.startsWith(who + '.') && S.min - S.said[id] < 1).map((id) => D.words.lines[who].find((l) => l.id === id)).filter(Boolean).map((l) => l.t);
  return { who, name: D.people[who].name, callsHim: D.people[who].callsHim, now: clockWords(S.min, D), knows, decided, lately, wants: P.wants, hides: P.hides, speaks: P.speaks, never: P.never, mood: ['afraid', 'liked', 'sore', 'paid'].filter((k) => T[k]) };
}
