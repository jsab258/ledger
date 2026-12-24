// What comes back to Frank while he can still act on it: from the deed to Sheila's count. It only watches and changes nothing.
//   node check/comes-back.mjs [evenings] [first seed]      the shares; the six examples; the best and the emptiest evenings
// A deed of weight is a window, somebody struck, or a telephone wire. A line counts as speaking of it when the words themselves
// ask that their speaker holds it (the field c in data/words), so no line is counted for sounding like it.
import { evening as plays, KIND_NAMES } from '../../check/players.mjs';
import { loadData } from '../../check/load.mjs';
import { begin, step } from '../../rules/evening.js';
import { inputsFor, drives, play } from '../../play/standin.js';
import { Player, SIX } from '../example/players.mjs';

const D = loadData(), N = D.numbers, COUNT = N.clock.end, NINE = N.clock.nine;
const LINES = {}, SAYS = {};
for (const w in D.words.lines) for (const l of D.words.lines[w]) LINES[l.id] = l;
for (const f of D.words.frank) SAYS[f.id] = f;
const hour = (m) => { const x = Math.floor(m) % 1440; return Math.floor(x / 60) + '.' + String(x % 60).padStart(2, '0'); };
const share = (n, of) => (of ? Math.round((100 * n) / of) + '%' : 'none') + ' (' + n + ' of ' + of + ')';
const middle = (list) => { const l = list.slice().sort((a, b) => a - b); return l.length ? l[Math.floor(l.length / 2)] : null; };
const tally = (list) => Object.entries(list.reduce((o, x) => { o[x] = (o[x] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]);

// ---------- every step of an evening ----------
function record(seed, actions) {
  const r = begin(D, seed), steps = [{ input: null, before: r.state, out: r.out, after: r.state }];
  let S = r.state;
  const feed = (i) => { const x = step(S, i, D); steps.push({ input: i, before: S, out: x.out, after: x.state }); S = x.state; };
  for (const a of actions) {
    for (const i of inputsFor(a, S, D)) if (!(i.ifFree && (S.talk || S.over || S.trip || S.frank.at === 'station' || S.frank.at !== (i.at || 'way')))) feed(i);
    for (let g = 0; S.trip && S.trip.going && !S.talk && g < 4; g++) for (const i of drives(S, D)) feed(i);
  }
  return steps;
}
const byChance = (kind, seed) => record(seed, plays(kind, seed, D).log.slice(1).map((l) => l.action));
// one of the six examples, listened to while it is played
function example(kind, seed) {
  const steps = [], feed = Player.prototype.feed;
  Player.prototype.feed = function (input) { const before = this.S, had = this.out.length; feed.call(this, input); steps.push({ input, before, out: this.out.slice(had), after: this.S }); };
  try { SIX[kind](seed, kind); } finally { Player.prototype.feed = feed; }
  return steps;
}

// ---------- what was said to him of what he did ----------
const DEEDS = { window: ['window', 'owned', 'found', 'sold'], blow: ['blow', 'ownedblow'], wire: ['wire'] };
const KIND = {}; for (const d in DEEDS) for (const k of DEEDS[d]) KIND[k] = d;
const ATONCE = /^(hit|shove|car|door\.wire|takes\.|afternoon\.hit|threaten|insult|want\.jibe|ride\.(crash|arrive))/;
const OPENS = /(\.open|\.adds|story\.\w+|ride\.guess|ride\.refuse|word\.\w+|over\.\w+|named\.open|count\.asks|thing\.\w+|knows\.\w+|count\.(nine|watch|owed\.\w+)|ticket\.open|counter\.none)$/;
const claims = (l) => (l && l.c ? l.c.split(' ').filter((t) => t[0] !== '!') : []);
const holds = (S, who, kind) => (S.holds[who] || []).filter((h) => h.kind === kind);
// how the speaker came by it: his own eyes, from Frank himself, from somebody, or only from what is left lying
function cameBy(S, who, d) {
  const own = holds(S, who, d).filter((h) => ['saw', 'party'].includes(h.how)), all = DEEDS[d].flatMap((k) => holds(S, who, k)), told = all.filter((h) => h.how === 'told').sort((a, b) => b.sure - a.sure)[0];
  if (own.length) return { how: 'eyes' };
  if (all.some((h) => ['owned', 'ownedblow'].includes(h.kind) && h.how !== 'told')) return { how: 'himself' };
  if (told) return { how: 'told', from: told.from };
  return { how: all.length ? 'found' : 'none' };
}
const hasName = (S, who, d) => DEEDS[d].some((k) => holds(S, who, k).some((h) => h.by === 'frank' && !h.shaken && h.how !== 'guess' && h.sure >= N.sure.nameHoldsFrom));
// what of it is not as it was, in the very words he hears
function wrongIn(text, S, beat) {
  const T = S.things, w = [];
  if (!T.deed) return w;
  const took = S.events.find((e) => e.id === T.deed).took, t = text;
  if (T.how === 'coat' && /\bbrick\b/i.test(t) && !/no brick/i.test(t)) w.push('a brick for the elbow');
  if (T.how === 'stone' && /\belbow\b/i.test(t) && !/holding your elbow/.test(t)) w.push('an elbow for the brick');
  if (/\brings\b/i.test(t) && !/rings (it|me|her|you)/i.test(t)) w.push('rings he never took');
  if (took && /away with nothing|took nothing|nothing gone|nothing at all/i.test(t)) w.push('nothing taken');
  if (/small hours|middle of the night|dead of night/i.test(t.replace(/rang me in the middle of the night/, '')) && T.brokeAt < 1440) w.push('the small hours');
  if (/timber ship/.test(t)) w.push('somebody off a ship did it');
  if (/he'd a van/.test(t)) w.push('a van');
  return w;
}
function look(steps) {
  const end = steps[steps.length - 1].after, deeds = end.events.filter((e) => e.by === 'frank' && DEEDS[e.kind]), first = deeds.length ? deeds[0].min : null, heard = [];
  steps.forEach((s, i) => {
    let min = s.before.min;
    const act = s.input && s.input.choose ? (SAYS[s.input.choose] || {}).a : s.input && s.input.say !== undefined ? 'typed' : s.input && s.input.hands ? s.input.hands : null;
    for (const o of s.out) {
      if (o.do === 'clock' && typeof o.min === 'number') min = o.min;
      if (o.do !== 'say' || o.who === 'frank') continue;
      const l = LINES[o.line], S = s.after, kinds = new Set(), beat = o.beat || '';
      if (first === null || min < first) continue;
      for (const t of claims(l)) for (const p of t.split('|')) { const k = p.split(':'); if (k[0] === 'k' && KIND[k[1]] && holds(S, o.who, k[1].replace(/[>=?].*/, '')).length) kinds.add(KIND[k[1]]); }
      const lie = claims(l).some((t) => t.startsWith('k:blame'));
      if (!kinds.size && !lie && beat !== 'ride.guess') continue; // her guess claims nothing, and is about it all the same
      const list = [...kinds].filter((k) => deeds.some((d) => (d.kind === k) && d.min <= min + 0.01)), h = list.length ? cameBy(S, o.who, list[0]) : null;
      heard.push({ i, min, who: o.who, beat, text: o.text, kinds: list, lie, atonce: ATONCE.test(beat), opens: OPENS.test(beat), act, src: h ? h.how : 'none', from: h && h.from ? h.from : null, named: list.length ? hasName(S, o.who, list[0]) : false, wrong: wrongIn(o.text, S, beat), count: !!S.count || beat.startsWith('count.') });
    }
  });
  return { steps, end, deeds, first, heard };
}

// ---------- what he could answer, and what comes of it ----------
const choicesOf = (out) => [...out].reverse().find((o) => o.do === 'choices') || { talk: [], hands: [] };
const PASSIVE = ['leave', 'nothing', 'steady', 'blank', 'no', 'refuse', 'quiet', 'line'];
function goOn(S, out, later) { // from here on he says as little as he can, and the day goes by
  for (let n = 0; !S.over && n < 160; n++) {
    let a;
    if (S.talk) {
      const c = choicesOf(out).talk, k = PASSIVE.map((p) => c.find((x) => SAYS[x.id] && SAYS[x.id].a === p)).find(Boolean) || c[c.length - 1];
      if (!k) break;
      a = { choose: k.id };
    } else a = { until: COUNT + 5 };
    const r = play(step, S, a, D);
    S = r.state; out = r.out;
    for (const o of out) if (o.do === 'say' && o.who !== 'frank') later.push(o.who + ' ' + (LINES[o.line] && LINES[o.line].c && /from:brenda:denied/.test(LINES[o.line].if || '') ? 'passes on that he says it was not him' : o.beat) + '|' + o.text);
  }
  return S;
}
const believe = (S) => Object.keys(S.holds).filter((w) => S.holds[w].some((h) => ['window', 'owned'].includes(h.kind) && h.by === 'frank' && !h.shaken && h.sure >= N.sure.nameHoldsFrom));
const right = (S) => { const d = S.events.find((e) => e.id === S.things.deed); return Object.keys(S.holds).filter((w) => { const l = S.holds[w].filter((h) => ['window', 'owned'].includes(h.kind) && h.how !== 'guess'); return l.length && l.some((h) => (h.slots.how === undefined || h.slots.how === d.how) && (h.slots.took === undefined || h.slots.took === (d.took || 'nothing')) && h.slots.when !== 'small hours'); }); };
function whatFollows(at, who) {
  const c = choicesOf(at.out).talk, seen = {}, res = {};
  for (const x of c) { const f = SAYS[x.id]; if (!f || f.hands) continue; const k = f.a === 'ask' ? null : f.a + (f.a === 'blame' && f.o ? '' : ''); if (k && !seen[k]) { seen[k] = true; const r = play(step, at.after, { choose: x.id }, D); const reply = r.out.filter((o) => o.do === 'say' && o.who !== 'frank').map((o) => o.text).join(' '); const later = []; res[k] = { says: f.t || x.words, reply, S: goOn(r.state, r.out, later), later }; } }
  const base = res.leave || res.nothing || Object.values(res)[0];
  if (!base) return {};
  const o = {}, ear = (S) => Object.keys(S.holds).filter((w) => S.holds[w].some((h) => h.kind === 'blame')).length;
  for (const k in res) {
    const a = res[k].S, b = base.S, d = {};
    const names = believe(a).length - believe(b).length, rights = right(a).length - right(b).length, reg = Math.round(100 * (a.people[who].regard - b.people[who].regard)) / 100;
    if (names) d.names = names;
    if (rights) d.right = rights;
    if (reg) d.regard = reg;
    if (ear(a) !== ear(b)) d.blame = ear(a) - ear(b);
    for (const q of ['arrested', 'rentpaid', 'signednamed', 'lostcar', 'friday']) if (!!a.did[q] !== !!b.did[q]) d[q] = !!a.did[q];
    if (a.frank.pence !== b.frank.pence) d.pence = a.frank.pence - b.frank.pence;
    const ka = a.ledger.map((l) => l.line).filter((x) => !b.ledger.some((y) => y.line === x)); if (ka.length) d.book = ka;
    const nw = [...new Set([...new Set(res[k].later)].filter((x) => !base.later.includes(x)).map((x) => x.split('|')[0]))].filter((x) => !/\.(bye|arrive|leave|nothing|enough)$/.test(x)); if (nw.length) d.later = nw; // that somebody takes his leave in other words is no consequence
    o[k] = { d, reply: res[k].reply, says: res[k].says };
  }
  return o;
}

// ---------- who saw, and when he learns of it ----------
function eyes(E) {
  const list = [];
  for (const who in E.end.holds) {
    const h = E.end.holds[who].find((x) => x.how === 'saw' && ['window', 'blow', 'wire'].includes(x.kind) && E.deeds.some((d) => d.id === x.ev && d.on !== who));
    if (!h) continue;
    const S = E.end, looks = S.ledger.find((l) => l.key === 'knows:' + who && !l.ink), ways = [];
    if (looks) ways.push({ min: looks.min, by: 'he saw them looking' });
    const own = E.heard.find((x) => x.who === who && x.min >= h.min && x.kinds.length && !x.atonce && !x.count);
    if (own) ways.push({ min: own.min, by: 'their own mouth' });
    const third = S.ledger.find((l) => l.fill && l.fill.from === who && l.key !== 'knows:' + who && !(own && own.min <= l.min));
    if (third) ways.push({ min: third.min, by: 'somebody else (' + third.fill.who + ')' });
    ways.sort((a, b) => a.min - b.min);
    const w = ways[0] || null, at = w && E.steps.find((s) => s.after.min >= w.min), r = at && at.after.resolve[who];
    list.push({ who, saw: h.min, named: h.by === 'frank', learns: w, stage: r ? r.stage : null, surely: ways.find((x) => x.by !== 'he saw them looking') || null });
  }
  return list;
}


// ---------- the count of it all ----------
const isMain = process.argv[1] && process.argv[1].endsWith('comes-back.mjs');
if (isMain) {
  const many = Number(process.argv[2] || 400), from = Number(process.argv[3] || 1000), all = [];
  for (let i = 0; i < many; i++) { const kind = KIND_NAMES[i % KIND_NAMES.length]; all.push(Object.assign(look(byChance(kind, from + i)), { name: kind + ' ' + (from + i) })); }
  const SEEDS = { runs: ['Elif', 41], pays: ['Jonas', 41], decent: ['Priya', 43], bully: ['Marek', 41], nothing: ['Luca', 45], types: ['Mirjam', 41] };
  const six = [];
  for (const k in SEEDS) {
    try { six.push(Object.assign(look(example(k, SEEDS[k][1])), { name: SEEDS[k][0] })); } catch (e) { console.log(SEEDS[k][0] + '\'s evening cannot be played to its end: ' + e.message); }
  }
  report('BY CHANCE', all);
  report('THE SIX', six);
  console.log('\n=== the six, one by one');
  for (const E of six) tell(E);
  const worth = (E) => { const b = back(E); return new Set(b.map((h) => h.who)).size * 2 + b.filter((h) => h.src === 'told').length + b.filter((h) => h.wrong.length).length * 2; };
  const deeds = all.filter((E) => E.deeds.length).sort((a, b) => worth(b) - worth(a));
  console.log('\n=== the fullest'); for (const E of deeds.slice(0, 6)) tell(E);
  console.log('\n=== the emptiest'); for (const E of deeds.slice(-12)) tell(E);
}
// what he can say back on such an occasion, and whether anything but the reply comes of it by the end of the day
function answers(where, list) {
  const offered = {}, does = {};
  let cases = 0;
  for (const h of list) {
    const s = h.E.steps[h.i];
    if (s.after.over || !s.after.talk) continue;
    cases++;
    const r = whatFollows(s, h.who);
    for (const k in r) {
      offered[k] = (offered[k] || 0) + 1;
      const o = does[k] = does[k] || { n: 0, any: 0, d: [], replies: [], book: [] }, d = r[k].d;
      o.n++;
      if (Object.keys(d).some((x) => x !== 'book' && x !== 'later')) o.any++;
      if (d.later) { o.talked = (o.talked || 0) + 1; o.later = (o.later || []).concat(d.later); }
      for (const q in d) if (q !== 'book' && q !== 'later') o.d.push(q + ' ' + (typeof d[q] === 'number' ? (d[q] > 0 ? 'up' : 'down') : d[q]));
      if (d.book) o.book.push(...d.book);
      o.replies.push(r[k].reply);
    }
  }
  console.log('   answers open to him ' + where + ', of', cases, 'occasions with a talk open:', Object.entries(offered).sort((a, b) => b[1] - a[1]).map((x) => x[0] + ' ' + x[1]).join(' | '));
  for (const k in does) console.log('     ' + k.padEnd(10), 'more comes of it than of saying nothing:', share(does[k].any, does[k].n), '|', tally(does[k].d).slice(0, 8).map((x) => x.join(' ')).join(', '), '| his Ledger:', tally(does[k].book).slice(0, 4).map((x) => x.join(' ')).join(', '), '| later somebody says something else to him:', share(does[k].talked || 0, does[k].n), tally(does[k].later || []).slice(0, 7).map((x) => x.join(' ')).join(', '), '| e.g.', (tally(does[k].replies)[0] || [''])[0].slice(0, 130));
}
// said to him by somebody who began it, after the deed itself and before the count
function back(E) { return E.heard.filter((h) => !h.atonce && !h.count && h.opens && h.kinds.length); }
function tell(E) {
  console.log('\n--- ' + E.name + ' | ' + E.deeds.map((d) => d.kind + (d.on && d.on !== 'rita' || d.kind === 'blow' ? ' ' + d.on : '') + ' ' + hour(d.min)).join(', '));
  for (const h of E.heard) if (!h.atonce) console.log('  ' + (h.min < 1440 ? 'Wed ' : 'Thu ') + hour(h.min).padEnd(6) + h.who.padEnd(8) + h.beat.padEnd(26) + h.src + (h.from ? ' by ' + h.from : '') + (h.wrong.length ? ' WRONG: ' + h.wrong.join(', ') : '') + ' | ' + h.text.slice(0, 150));
  for (const e of eyes(E)) console.log('  eyes ' + e.who + ' ' + hour(e.saw) + ' -> ' + (e.learns ? hour(e.learns.min) + (e.learns.min > 1440 ? ' Thu' : '') + ' ' + e.learns.by + ', ' + (e.stage || '') : 'never') + (e.surely ? ' | said ' + hour(e.surely.min) + ' ' + e.surely.by : ''));
}
function report(title, all) {
  const w = all.filter((E) => E.deeds.length);
  console.log('\n===== ' + title + ': ' + all.length + ' evenings, a deed of weight in ' + share(w.length, all.length) + '; window ' + w.filter((E) => E.deeds.some((d) => d.kind === 'window')).length + ', struck ' + w.filter((E) => E.deeds.some((d) => d.kind === 'blow')).length + ', wire ' + w.filter((E) => E.deeds.some((d) => d.kind === 'wire')).length);
  // 1
  const n = w.map((E) => new Set(back(E).map((h) => h.who)).size), nTold = w.map((E) => new Set(back(E).filter((h) => h.src === 'told').map((h) => h.who)).size);
  console.log('1. begun to his face by, people:', tally(n).sort((a, b) => a[0] - b[0]).map((x) => x[0] + ': ' + share(x[1], w.length)).join('  '), '| middle', middle(n));
  console.log('   of these, by somebody who has it from others:', tally(nTold).sort((a, b) => a[0] - b[0]).map((x) => x[0] + ': ' + share(x[1], w.length)).join('  '), '| middle', middle(nTold));
  const occ = w.flatMap((E) => { const seen = new Set(); return back(E).filter((h) => { const k = h.i + h.who; if (seen.has(k)) return false; seen.add(k); return true; }).map((h) => Object.assign({ E }, h)); });
  const band = (m) => (m < 1440 ? 'Wed ' : 'Thu ') + hour(Math.floor(m / 60) * 60).replace('.00', '') + ' to ' + hour(Math.floor(m / 60) * 60 + 60).replace('.00', '');
  console.log('   occasions', occ.length, 'by the hour:', tally(occ.map((h) => band(h.min))).map((x) => x[0] + ': ' + x[1]).join(' | '));
  console.log('   occasions by whom:', tally(occ.map((h) => h.who + ' ' + h.beat.replace(/\.\w+$/, (m) => (/thing|story/.test(h.beat) ? '' : m)))).map((x) => x[0] + ' ' + x[1]).join(' | '));
  console.log('   evenings in which each of them begins it:', tally(w.flatMap((E) => [...new Set(back(E).map((h) => h.who))])).map((x) => x[0] + ' ' + share(x[1], w.length)).join(' | '));
  const gap = []; let untold = 0, total = 0; const per = {};
  for (const E of w) for (const k of ['window', 'blow', 'wire']) { const d = E.deeds.find((x) => x.kind === k); if (!d) continue; total++; const h = back(E).find((x) => x.kinds.includes(k) && x.min >= d.min); per[k] = per[k] || [0, 0]; per[k][1]++; if (h) { gap.push(h.min - d.min); per[k][0]++; } else untold++; }
  console.log('   each kind of deed said to his face before the count:', Object.entries(per).map((x) => x[0] + ' ' + share(x[1][0], x[1][1])).join(' | '), '| minutes until then, middle', middle(gap));
  const quiet = w.map((E) => { const m = [E.first, ...back(E).map((h) => h.min), COUNT]; let g = 0, at = 0; for (let i = 1; i < m.length; i++) { const a = Math.max(m[i - 1], 0), b = m[i]; const awake = Math.max(0, Math.min(b, 1380) - Math.min(a, 1380)) + Math.max(0, Math.max(b, 1935) - Math.max(a, 1935)); if (awake > g) { g = awake; at = a; } } return { g, at }; });
  console.log('   the longest stretch of his waking hours without a word of it, middle, minutes:', middle(quiet.map((q) => q.g)), '| it begins at', tally(quiet.map((q) => band(q.at))).slice(0, 5).map((x) => x.join(' ')).join(', '));
  // 2
  const wrong = occ.filter((h) => w.some((E) => E === h.E && E.heard.some((x) => x.i === h.i && x.who === h.who && x.wrong.length)));
  const wrongE = new Set(wrong.map((h) => h.E));
  const win = w.filter((E) => E.deeds.some((d) => d.kind === 'window'));
  console.log('2. a version that is wrong, to his face: occasions', share(wrong.length, occ.length), '| evenings with a window', share(wrongE.size, win.length), '| by', tally(wrong.map((h) => h.who + ' ' + band(h.min))).map((x) => x.join(' ')).join(', '));
  console.log('   what is wrong:', tally(wrong.flatMap((h) => [...new Set(h.E.heard.filter((x) => x.i === h.i && x.who === h.who).flatMap((x) => x.wrong))])).map((x) => x.join(' ')).join(' | '));
  console.log('   his own lie said back to him: evenings', share(w.filter((E) => E.heard.some((h) => h.lie && !h.count && h.opens)).length, w.filter((E) => E.end.events.some((e) => e.kind === 'blame')).length) + ' of those in which he told one');
  const parts = wrong.filter((h) => h.E.heard.some((x) => x.i === h.i && x.wrong.some((q) => !/van|ship/.test(q))));
  console.log('   of these a part of the story is wrong, and not only her guess who it was:', share(parts.length, win.length), 'of the evenings with a window; she has his name in', share(parts.filter((h) => h.named).length, parts.length));
  answers('there', wrong);
  const nameless = occ.filter((h) => h.kinds.includes('window') && !h.named && h.src !== 'eyes');
  console.log('   it is spoken of to him by somebody who has not got his name for it: occasions', share(nameless.length, occ.length), '| evenings', share(new Set(nameless.map((h) => h.E)).size, win.length), '| by', tally(nameless.map((h) => h.who + ' ' + band(h.min))).slice(0, 8).map((x) => x.join(' ')).join(', '));
  answers('to one without his name', nameless);
  // 3
  const saw = w.flatMap((E) => eyes(E).map((e) => Object.assign({ E }, e))), others = saw.filter((e) => ['ada', 'peart', 'jason', 'darren'].includes(e.who));
  console.log('3. somebody saw: evenings', share(new Set(others.map((e) => e.E)).size, w.length), '(Ada, Mr Peart, the lad, Darren); eyes', others.length, 'by', tally(others.map((e) => e.who)).map((x) => x.join(' ')).join(', '), '| Ron saw in', saw.filter((e) => e.who === 'ron').length);
  const l = others.filter((e) => e.learns), sure = others.filter((e) => e.surely);
  console.log('   he learns of it (a look counts):', share(l.length, others.length), '| how first:', tally(l.map((e) => e.learns.by)).map((x) => x.join(' ')).join(' | '));
  console.log('   within 5 minutes', share(l.filter((e) => e.learns.min - e.saw <= 5).length, others.length), '| the same evening', share(l.filter((e) => e.learns.min < 1440).length, others.length), '| hours left to the count, middle', Math.round((COUNT - middle(l.map((e) => e.learns.min))) / 6) / 10);
  console.log('   where the one who saw was when he learned it:', tally(l.map((e) => e.who + ' ' + (e.stage || 'nothing to stop'))).map((x) => x.join(' ')).join(' | '));
  console.log('   it is said aloud to him that they saw:', share(sure.length, others.length), '| by', tally(sure.map((e) => e.surely.by)).map((x) => x.join(' ')).join(' | '), '| hours left, middle', Math.round((COUNT - middle(sure.map((e) => e.surely.min))) / 6) / 10);
  console.log('   never at all:', tally(others.filter((e) => !e.learns).map((e) => e.who)).map((x) => x.join(' ')).join(', '), '| evenings with eyes he never learns of', share(new Set(others.filter((e) => !e.learns).map((e) => e.E)).size, w.length));
  const rang = [], wentIn = { yes: 0, no: 0 }, stopped = {};
  for (const e of others.filter((x) => ['ada', 'peart'].includes(x.who))) {
    const c = e.E.end.events.find((x) => x.kind === 'called' && x.by === e.who && x.min >= e.saw), talked = e.E.steps.some((s) => s.after.talk && s.after.talk.who === e.who && s.after.min >= e.saw && s.after.min <= (c ? c.min : e.saw + 30));
    if (c) rang.push(c.min - e.saw);
    if (e.learns && e.learns.min < 1440) { wentIn[talked ? 'yes' : 'no']++; const k = (talked ? 'went to them' : 'did not go') + ': ' + (c ? 'rang' : 'did not ring'); stopped[k] = (stopped[k] || 0) + 1; }
  }
  console.log('   from seeing to the call made, minutes, middle', middle(rang), 'which is seconds of play', Math.round(middle(rang) * N.clock.realSecondsPerGameHour / 60), '| having seen them look:', Object.entries(stopped).map((x) => x.join(' ')).join(' | '));
  // 4
  const nothing = w.filter((E) => !back(E).length), nohear = w.filter((E) => !back(E).some((h) => h.src === 'told')), nolook = nothing.filter((E) => !eyes(E).some((e) => e.learns && e.who !== 'ron'));
  console.log('4. nobody begins it with him before the count:', share(nothing.length, w.length), '| and nobody was seen looking either:', share(nolook.length, w.length), '| nothing from anybody who only heard of it:', share(nohear.length, w.length), '| kinds:', tally(nothing.map((E) => E.name.split(' ')[0])).map((x) => x.join(' ')).join(', '));
  const night = w.filter((E) => !back(E).some((h) => h.min < 1440)), day = w.filter((E) => !back(E).some((h) => h.min > 1440));
  console.log('   nothing on the evening itself:', share(night.length, w.length), '| nothing all Thursday until the count:', share(day.length, w.length), '| one person only:', share(n.filter((x) => x === 1).length, w.length));
  // 5
  const co = w.filter((E) => E.end.count), sh = co.filter((E) => E.end.count.teller === 'sheila'), knows = (E) => E.heard.filter((h) => h.count && /^count\.(knows|watch|nine)/.test(h.beat));
  console.log('5. counted by Sheila', share(sh.length, w.length), 'by Pauline', co.length - sh.length, '| Sheila shows that she has heard:', share(sh.filter((E) => knows(E).length).length, sh.length), '| lines a time, middle', middle(sh.map((E) => knows(E).length)), '| Pauline', share(co.filter((E) => E.end.count.teller !== 'sheila' && knows(E).length).length, co.length - sh.length));
  console.log('   which:', tally(sh.flatMap((E) => knows(E).map((h) => h.beat))).map((x) => x.join(' ')).join(' | '));
  const all5 = {}; for (const E of sh) for (const s of E.steps) for (const o of s.out) if (o.do === 'say' && /^count\.knows/.test(o.beat || '')) all5[o.beat] = (all5[o.beat] || 0) + 1;
  console.log('   everything of the kind she says:', JSON.stringify(all5), '| of the want', share(sh.filter((E) => E.steps.some((s) => s.out.some((o) => o.beat === 'count.knows.want'))).length, sh.length));
  // after her last word on it: what does she ask, and does the answer change anything
  const asks = {}, ch = {}, follows = {}; let c5 = 0;
  for (const E of sh) { const k = E.steps.findIndex((s) => s.out.some((o) => o.do === 'say' && /^count\.line$/.test(o.beat || ''))); if (k < 0) continue; c5++; const st = E.steps[k], q = st.out.filter((o) => o.do === 'say' && o.beat === 'count.line').map((o) => o.text)[0]; asks[q.replace(/Quarter to six.*?pounds[,.]?/, '...').slice(0, 90)] = (asks[q.replace(/Quarter to six.*?pounds[,.]?/, '...').slice(0, 90)] || 0) + 1; const r = whatFollows(st, 'sheila'); for (const a in r) { ch[a] = (ch[a] || 0) + 1; follows[a] = (follows[a] || []).concat(Object.keys(r[a].d).filter((x) => x !== 'book' && x !== 'later').map((x) => x + ' ' + r[a].d[x])); } }
  console.log('   then she asks:', Object.entries(asks).map((x) => x[1] + ' ' + x[0]).join(' | '));
  console.log('   his answers there, of', c5, ':', Object.keys(ch).map((a) => a + ' ' + ch[a] + ' (follows: ' + (tally(follows[a]).map((x) => x.join(' x')).join(', ') || 'nothing') + ')').join(' | '));
}

export { back, byChance, example, look, eyes, whatFollows, choicesOf, KIND_NAMES, SAYS, LINES, D, N, hour, share, middle, tally, COUNT, NINE, believe };
