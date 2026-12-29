// Play by hand. One choice at a time, and only what Frank sees, hears or knows.
//   node play/hand.mjs <game> new [seed] [days]   begins a game (7 days if nothing is said)
//   node play/hand.mjs <game> <number>            takes that answer and goes on to the next choice
//   node play/hand.mjs <game>                     shows the choice again
//   node play/hand.mjs <game> people|money|diary  looks something up; it takes no time
// Driving, eating, sleeping and waiting run on by themselves until something comes up. The game lies in out/hand/<game>.json, and
// everything that was shown and chosen in out/hand/<game>.log.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadTown } from '../load.mjs';
import { begin, next, answer, save, load } from '../rules/town.js';
import { DAY, dayOf, minOf, wday, hhmm, weather, NAMES } from '../rules/time.js';
import { gbp, owed } from '../rules/purse.js';
import { brings } from '../rules/deeds.js';
import { teller, line, hanging, inHand, inWords, DULL, AWAY } from '../tell.mjs';
import { say, cap, mins, risky, stands, nearby, adds } from './say.mjs';
import { look } from './look.mjs';
const OUT = fileURLToPath(new URL('../out/hand/', import.meta.url)), SKY = { dry_overcast: 'dry and grey', drizzle: 'drizzle', rain: 'rain' };
// the small questions of a ride answer themselves the plain way; what weighs something is put to him
const SMALL = { talker: 'let them talk', face: 'give his name', hurry: 'thirty', wait: 'wait', runner: 'let them go' };
const day = (m) => `${NAMES[wday(m)]}`;
export const fresh = (D, seed, days = 7, o = {}) => ({ W: begin(D, seed, o), S: { seed, days, seen: 0, told: [], met: [], said: {}, turns: 0, page: 0, macro: null, back: [], n: 0 } });
const small = (a) => a.kind === 'fare' && SMALL[a.w];
// ---- what goes on by itself until something is worth asking ----
const PRESS = new Set(['heads.see', 'heads.keep', 'heads.late', 'asked.brings', 'foe.back', 'foe.see', 'talked.goes', 'things.fence', 'big.on', 'court.asks', 'court.home', 'near.goes', 'threads.goes']);
const pressing = (a) => a.opts.filter((o) => PRESS.has(o.do)).map((o) => o.id);
function runOn(W, D, S) {
  for (let g = 0; g < 4000; g++) {
    const a = next(W, D); if (!a) return null; if (small(a)) { answer(W, D, SMALL[a.w]); continue; } const m = S.macro; if (a.kind !== 'free') { S.left = m; S.macro = null; return a; }
    { const go = a.opts.find((o) => o.do === 'heads.keep' || o.do === 'story.keep'); if (go && a.opts.every((o) => o === go || ['life.wait', 'life.eat'].includes(o.do)) && !(m?.do === 'wait' && m.meant)) { S.macro = null; answer(W, D, go.id); continue; } }
    if (!m) return a; m.had ??= pressing(a);
    const gone = W.now - m.from, fresh = pressing(a).some((id) => !m.had.includes(id)), by = (k) => a.opts.find((o) => o.do === k), x = minOf(W.now); let id = null;
    if (!(fresh && gone > 5)) {
      if (m.do === 'drive' && gone < m.max) id = by('life.eat')?.id ?? (x >= 16 * 60 && by('life.count') ? by('life.count').id : null) ?? by('fares.work')?.id ?? null;
      if (m.do === 'wait' && gone < m.max) id = by('life.eat')?.id ?? by('life.wait')?.id;
    }
    if (!id) { S.macro = null; return a; } answer(W, D, id);
  }
  return next(W, D);
}
const POTS = new Set(['pocket', 'dirty', 'tin', 'night', 'bank']);
// ---- what has happened since the last choice, as he saw and heard it ----
// what he was asked a moment ago is not told to him again: only what came of it
const bare = (z) => z.replace(/ \([^)]*\)/g, '').replace(/\s+/g, ' ').trim().toLowerCase(), parts = (s) => s.split(/(?<=[.!?])\s+(?=[A-Z£])/);
function cutAsked(S, s) { if (!S.q?.length || !s) return s; const l = parts(s); let i = 0; while (i < l.length && S.q.includes(bare(l[i]))) i++; return i ? l.slice(i).join(' ') : s; }
// what he has just chosen is always told, even when the next question grows out of it
const hisAnswer = (W, D, id) => { const e = id && W.log[W.index[id]]; return !!e && e.who === D.roles.me && (e.b ?? []).some((b) => String(b).startsWith('choice:')); };
// whoever was asked for news passes it on here, or has none
const passesOn = (W, D, t, e) => {
  const me = D.roles.me, l = e.k === 'tells.him' ? [] : (W.holds[me] ?? []).filter((h) => h.e === e.id && h.how === 'told' && h.from !== me && D.people[h.from] && W.deeds[h.d].by !== me).slice(0, 2);
  if (l.length) return ' ' + l.map((h) => cap(t.fill({ m: e.m, who: h.from, to: me, at: null, n: { deed: h.d } }, D.tell.lines['tells.him']))).join(' ');
  const o = e.k === 'card' && D.cards.cards.find((c) => c.id === e.n.card)?.o?.[e.n.did], asked = (e.k === 'bars.sits' && e.n.how === 'what is being said') || (e.k === 'wall' && e.n.how === 'talk to him') || (o?.do ?? []).some((x) => x[0] === 'news'), p = e.who === me ? e.to : e.who;
  return asked && p ? t.fill({ m: e.m, who: p, to: me, at: null, n: {} }, ' {who.He} has heard nothing that Frank does not know.') : '';
};
function since(W, D, t, S, skip) {
  const me = D.roles.me, l = W.log.slice(S.seen), later = new Set(W.log.filter((e) => e.k === 'told.of').flatMap((e) => { const o = W.log[W.index[e.n.of]]; return o?.k === 'foe.told' ? [e.n.of, o.n.of] : o?.k === 'foe.letter' ? [e.n.of, o.b[0]] : [e.n.of]; })), rows = [], wheel = { n: 0, p: 0, who: [] }, shown = {}, outs = {}, told = new Set(S.told); let last = 0;
  const add = (e, s) => { s = cutAsked(S, s); if (!s || !s.trim()) return; const r = rows.at(-1); s = t.intro(s); if (r && e.m - r.m < 5 && r.s.length < 5) { r.s.push(s); r.m = e.m; } else rows.push({ a: e.m, m: e.m, s: [s] }); last = e.m; };
  for (const e of l) {
    if (e.id === skip || told.has(e.id)) continue; t.at(e.m); const own = e.who === me || e.to === me || (e.here ?? []).includes(me);
    if (e.k === 'fare') continue; if (e.r === 'fares.paid') { wheel.n++; wheel.p += e.n.pence; if (e.to && !wheel.who.includes(e.to)) wheel.who.push(e.to); continue; }
    if (e.k === 'shows') { const s = e.n.step; if (!['avoid', 'refuse', 'confront', 'watch', 'comment'].includes(s)) continue; if (['confront', 'comment'].includes(s) && W.deeds[e.n.deed]) { const z = (S.said ??= {})[e.n.deed]; if (z && W.now - z.m < 7 * DAY) { if (z.n++ < 2) add(e, z.page === S.seen ? `So does ${t.nm(e.who)}.` : W.deeds[e.n.deed].on === e.who ? `${cap(t.nm(e.who))} does not let him forget what was done to ${t.pron(e.who, 'him')}.` : `${cap(t.nm(e.who))} has a word to say about ${t.deed(e.n.deed)} as well.`); continue; } S.said[e.n.deed] = { m: e.m, n: 1, page: S.seen }; add(e, `${cap(t.nm(e.who))} says ${s === 'confront' ? 'to his face' : 'as he goes by, half aloud,'} that ${t.deed(e.n.deed, 'did', true)}.`); continue; } (shown[s] ??= []).push(e.who); continue; }
    if (own && e.who === me && (e.k === 'calls' || (e.k === 'misses' && e.r === 'life.call') || e.r === 'phone.call')) { const w = D.hand.looksin[e.k === 'calls' ? e.n?.stands : e.k] ?? D.hand.looksin.civil; const talks = l.some((x) => x.who === e.to && x.to === me && ['tells.him', 'warns.him'].includes(x.k) && x.m >= e.m && x.m - e.m < 40) || (W.ask?.kind === 'thread' && W.ask.who === e.to && W.now - e.m < 45); add(e, talks ? t.fill(e, w[0]).replace(/ They talk about nothing much\./, '') : t.fill(e, w[0])); continue; }
    if (e.k === 'rent.part') { add(e, line(e, t, W, D)); continue; }
    if (own || e.r === 'firm.rent') for (const [f, z, p] of e.n?.pay ?? []) if (POTS.has(f) && !POTS.has(z) && (DULL.has(e.k) || (e.v ?? 0) < 1)) { const w = t.T.paidout[e.r] ?? t.T.paidout[e.r.split('.')[0]] ?? 'on small things'; outs[w] = (outs[w] ?? 0) + p; }
    if (e.k === 'eats' && own) { S.ate = e.m; continue; } if (!own && e.k !== 'paper' && e.k !== 'letter') continue; if (own && (e.v < 1 || (DULL.has(e.k) && e.k !== 'sheds') || AWAY.has(e.k) || later.has(e.id)) && !['paper', 'letter'].includes(e.k)) continue;
    if (e.k === 'gets.away' && e.b?.some((b) => W.log[W.index[b]]?.n?.end === e.n.end)) continue; /* said with the deed already */ if (e.k === 'day' || e.k === 'word.lost') continue; if (e.k === 'stayed.away' && !e.n.known) continue; /* he cannot know who waited where, when no word reached him */ const g = e.who === me && /^job\./.test(e.k) ? '' : goesBack(W, D, S, e), s = line(e, t, W, D)?.replace(/ ?Frank's choice: [^.]*\./, ''); add(e, (s && minOf(e.m) < 301 ? s.replace(/\btomorrow\b/g, 'today') : s) + (own && s ? passesOn(W, D, t, e) : '') + (g ? ` ${g}` : ''));
  }
  void last; const out = []; { const m0 = S.at ?? 0; if (W.me.segs.some((z) => z.why === 'waits for the car' && z.a >= m0 && z.b <= W.now)) out.push('One of the firm comes with the cab and fetches him.'); S.at = W.now; } if (wheel.n) out.push(`He drives: ${wheel.n === 1 ? 'one fare' : inWords(wheel.n) + ' fares'}, ${gbp(wheel.p)}.${wheel.who.length ? ` Among those who ride with him: ${t.list(wheel.who.slice(0, 4).map(t.nm))}.` : ''}`);
  { const l = W.log.slice(S.seen).filter((e) => e.k === 'paid.short'); if (l.length) rows.push({ a: l.at(-1).m, m: l.at(-1).m, s: [`What is missing is owed to ${l.length > 1 ? 'them' : t.nm(l[0].to)} next Friday, on top of the week; it is not forgotten till then.`] }); }
  { const o = Object.entries(outs).filter(([, p]) => p >= 100).sort((x, y) => y[1] - x[1]).slice(0, 4); if (o.length) out.push(`Paid out meanwhile: ${t.list(o.map(([w, p]) => `${gbp(p)} ${w}`))}.`); }
  for (const r of rows) out.push(`${hhmm(r.a)}${dayOf(r.a) !== dayOf(W.now) ? ' (' + day(r.a) + ')' : ''}  ${r.s.join(' ')}`);
  for (const [k, p] of Object.entries(shown)) { const u = [...new Set(p)].slice(0, 4); out.push(`${t.list(u.map(t.nm))} ${{ avoid: u.length > 1 ? 'cross the road when he comes' : 'crosses the road when he comes', refuse: u.length > 1 ? 'will have nothing to do with him' : 'will have nothing to do with him', confront: u.length > 1 ? 'say it to his face' : 'says it to his face', watch: u.length > 1 ? 'watch him' : 'watches him', comment: u.length > 1 ? 'say something as he goes by' : 'says something as he goes by' }[k]}.`); }
  return out;
}
// the choice of his that something grows out of, as far as he can know it: the deed is named, or the matter is his
// what he does himself he knows the reason of; what is done to him, said to him or found out about him has one he may have forgotten
const TOHIM = new Set('hears told.of looks.back arrested released charge.sheet interview before.bench sentence is.hurt run.down head.rides overhears trouble.ends witness.goes will.not.come paid.short answer challenged docked over.him knocks.down gunpoint missed.court tailed has.heard.nothing'.split(' '));
function goesBack(W, D, S, e, deep = 9) {
  if (!e || (e.v ?? 0) < 1 || (e.who === D.roles.me && deep === 9 && !TOHIM.has(e.k))) return ''; const x = W.deeds[e.n?.deed ?? e.n?.d], mine = x && x.by === D.roles.me; if (!mine && !e.mt && !(e.v >= 2)) return ''; const card = !mine && (e.n?.card || /^story\./.test(e.r ?? '')) && (e.k !== 'card' || !D.cards.cards.find((c) => c.id === e.n?.card)?.if?.some(([k]) => ['flag', 'flagis', 'no'].includes(k))); if (card) return ''; /* most hours of the story come whatever he chose; some hang on what he said */ if (mine && deep === 9) { const g = goesBack(W, D, S, { v: 2, k: e.k, who: e.who, to: e.to, mt: e.mt, b: [x.e] }, 6); if (g) return g; } const seen = new Set(); let ids = [...(e.b ?? [])];
  for (let i = 0; i < deep && ids.length; i++) { const nx = []; for (const b of ids) { if (!b || seen.has(b)) continue; seen.add(b); if (b.startsWith('choice:')) { const s = S.said[b.slice(7)]; if (s && !s.dull && s.turn < S.turns - 1 && S.named?.includes(b)) return ''; /* said once this turn already */ if (s && !s.dull && s.turn < S.turns - 1 && !S.back.includes(b + '|' + e.k)) { (S.named ??= []).push(b); S.back.push(b + '|' + e.k); if (S.back.length > 60) S.back.shift(); return `[This goes back to ${day(s.m)}, ${hhmm(s.m)}${s.with ? `, with ${s.with}` : s.at ? `, at ${s.at}` : ''}: ${s.kind === 'card' ? 'his choice was: ' : 'he chose to '}${s.label}.]`; } continue; } const z = W.log[W.index[b]]; if (z && (z.who === D.roles.me || z.to === D.roles.me || z.mt === e.mt || i < 2)) nx.push(...(z.b ?? [])); } ids = nx; }
  return '';
}
// ---- his own time: what he can do now ----
const uniq = (l) => [...new Map(l.map((o) => [o.id, o])).values()];
function freeWords(W, D, t, o) {
  const H = D.hand, a = o.a ?? {}, f = o.f ?? {}, who = a.who ?? a.p ?? null, X = t.X, n = { ...a, gain: round(Math.abs(f.gain ?? 0)) }, E = { m: W.now, who, to: D.roles.me, at: a.at ?? null, n }, F = (s) => t.fill(E, s ?? '').replace(/ +/g, ' ').trim(), key = { 'heads.see': () => { const q = W.matters[a.id]; E.who = q?.by; n.deed = q?.d?.[0]; }, 'heads.keep': () => { const u = W.dues[a.due], p = u?.who === D.roles.me ? u?.to : u?.who; E.who = p; E.at = u?.place; n.hour = u?.at; if (!p) n.nobody = true; }, 'heads.late': () => {}, 'heads.stops': () => { E.who = W.matters[a.id]?.by; }, 'asked.brings': () => { n.brings = a.how === 'sells' ? 'sell' : 'give'; }, 'asked.round': () => { n.asker = t.plain(W.asked?.list?.[a.d]?.p ?? 'street'); }, 'things.fence': () => { E.who = a.f; }, 'deeds.go': () => { E.who = null; n.by = D.roles.me; }, 'life.call': () => { if (o.sign) n.sign = 1; }, 'hold.debt': () => { if (owed(W, who, D.roles.me).some((d) => d.why === 'a fare run off on')) n.ran = 1; }, 'fares.work': () => { n.gain = Math.round((n.gain * 0.37) / 50) * 50; }, 'rivals.page': () => { n.price = D.rivals.fixer.read; }, 'hold.away': () => { const r = D.holdings.away.find((z) => z.id === a.id); n.price = r?.price; n.week = r?.week; }, 'hold.desk': () => { n.price = D.crew.desk.wage; }, 'firm.arrears': () => { n.gain = owed(W, D.roles.me, 'landlord').reduce((z, d) => z + d.pence, 0); }, 'foe.see': () => { n.head = t.plain(W.foe.plan?.head ?? W.foe.head); }, 'foe.back': () => { const z = W.foe.lost[a.i]; n.prize = z ? (z.prize ? t.pl(z.prize) : z.man ? t.plain(z.man) : 'what was his') : 'what was his'; }, 'hold.buy': () => { const r = D.shop.rows.find((z) => z.id === a.id); n.item = a.id; n.price = r?.pence; n.who_sells = a.p ? t.plain(a.p) : 'whoever sells it'; }, 'hold.car': () => { n.terms = a.terms ? ', paid off by the week' : ''; n.terms2 = a.terms ? ', a part of it now and the rest by the week' : ' at once'; }, 'hold.round': () => { E.who = D.place[a.at]?.owner; n.week = n.gain; }, 'hold.share': () => { E.who = D.place[a.at]?.owner; }, 'gear.rid': () => { n.what = `the ${a.k === 'blade' ? 'knife' : a.k}`; }, 'rivals.tale': () => { n.a_firm = X.firms[a.a]; n.b_firm = X.firms[a.b]; }, 'law.paper': () => { E.who = a.p; }, 'court.asks': () => { E.who = a.p; n.side_words = a.side === 'for' ? `, who ${n.stands}, and ask ${t.pron(a.p, 'him')} to speak for him in court` : ', who has signed against him'; n.side_risk = a.side === 'for' ? 'little danger; the bench is milder when somebody speaks for him' : 'a small danger; whoever stays at home counts for little in court'; }, 'phone.head': () => { E.who = W.rivals.firms[a.k]?.head; }, 'hold.debt': () => { if (owed(W, who, D.roles.me).some((d) => d.why === 'a fare run off on')) n.ran = 1; }, 'fares.work': () => { n.until = dayOf(W.now) * DAY + (a.until > DAY ? a.until % DAY : a.until); }, 'life.sleep': () => { n.until = Math.round(a.until / 10) * 10; } }[o.do];
  n.stands = { 'a friend': 'is a friend', warm: 'likes him well enough', civil: 'is civil to him', 'against him': 'cannot stand him', cool: 'does not care much for him' }[who ? stands(W, who) : ''] ?? 'he hardly knows'; n.mins = mins(f.mins); if (a.k && X.firms[a.k]) n.k_firm = X.firms[a.k]; key?.();
  let r = H.free[o.do + (n.nobody ? '.alone' : '')] ?? H.free[o.do]; if (!r) return { label: o.id, cost: mins(f.mins) || 'nothing', danger: risky(H, f), bare: true };
  if (o.do === 'deeds.go') { const w = H.deeds[a.row]; n.deed_words = w ? F(w) : a.row; n.risk = risky(H, f); n.heat = ''; n.on = a.on; } if (o.do === 'deeds.shed') n.shed_words = { cut: 'have his hair cut', shave: 'have his face shaved', coat: 'get rid of the coat he was seen in', beard: 'have his face shaved' }[a.how] ?? `change how he looks: ${o.id}`; if (o.do === 'asked.round' && a.note) r = [r[0] + ', with a ten-pound note', r[1] + ', and £10', r[2]];
  n.pence_gain = n.gain; const g = { gain: gbp(n.gain) }; const G = (s) => F(s.replace(/\{gain\}/g, g.gain).replace(/\{(deed_words|risk|heat|mins|stands|brings|asker|who_sells|terms|terms2|shed_words|side_words|side_risk|k_firm|a_firm|b_firm|item|id|k|what|head|prize)\}/g, (_, k) => n[k] ?? ''));
  const [l0, c, d0] = r.map(G), l = l0.replace(', who he hardly knows', ', whom he hardly knows'), l1 = nearby(W, D, t, o), d = l1 ? adds(d0, l1) : d0; return { label: l, cost: c, danger: f.late ? `${/^nothing/.test(d) ? '' : tidy(d) + '; '}he has to be indoors by ten, and somebody may knock` : d };
}
function menuFree(W, D, t, S, a) {
  for (const o of a.opts) if (o.do === 'life.call') o.sign = !!W.mayBring?.(W, D, o.a?.p ?? o.a?.who); /* whoever has something on the mind shows it */
  const by = (k) => a.opts.filter((o) => o.do === k), opt = (o, extra = {}) => ({ id: o.id, ...freeWords(W, D, t, o), ...extra }), l = [], used = new Set(), take = (o, x) => { if (!o || used.has(o.id)) return; used.add(o.id); l.push(opt(o, x)); };
  for (const o of a.opts) if (PRESS.has(o.do) && l.length < 5) take(o); const work = by('fares.work')[0], sleep = by('life.sleep')[0], wait = by('life.wait')[0], eat = by('life.eat')[0];
  if (work) { used.add(work.id); l.push({ id: work.id, macro: { do: 'drive', max: 240 }, label: `drive, and take what fares come, from the rank or over the radio${eat ? ', and eat on the way' : ''}`, cost: `up to four hours, or until something comes up; four whole hours bring about ${gbp(Math.max(200, Math.round((work.f.gain ?? 0) * 0.37 / 100) * 100))}`, danger: 'nothing to fear that he can see' }); }
  if (sleep) { used.add(sleep.id); l.push({ id: sleep.id, macro: { do: 'sleep', max: 0 }, ...freeWords(W, D, t, sleep) }); }
  const w = (o) => 1.2 * Math.min(1, (o.f?.gain ?? 0) / 6000) + 2 * (o.f?.warm ?? 0) + 0.15 * (o.f?.know ?? 0) - 0.6 * Math.max(0, o.f?.risk ?? 0) + (o.do.startsWith('hold') || o.do.startsWith('crew') ? 0.25 : 0) + (o.sign ? 0.4 : 0) - 0.4 * (S.said2?.[o.do] ?? 0), rest = a.opts.filter((o) => !used.has(o.id) && !['life.wait', 'life.eat', 'life.count'].includes(o.do) && !tired(W, S, o)).sort((p, q) => w(q) - w(p) || (p.id < q.id ? -1 : 1)), lim = { 'life.call': 2, 'phone.ring': 1, 'deeds.go': 2, 'deeds.case': 1, 'hold.buy': 1, 'crew.go': 1, 'aid.go': 1, 'hold.lend': 1, 'hold.debt': 1, 'asked.round': 1 }, had = {};
  for (const k of ['life.call', 'deeds.go']) { const o = rest.find((z) => z.do === k); if (o && l.length < 8) { take(o); had[k] = 1; } }
  for (const o of rest) { if (l.length >= 8) break; if (used.has(o.id) || (had[o.do] ?? 0) >= (lim[o.do] ?? 1)) continue; had[o.do] = (had[o.do] ?? 0) + 1; take(o); }
  if (wait) { used.add(wait.id); l.push({ id: wait.id, macro: { do: 'wait', max: 180 }, ...freeWords(W, D, t, wait) }); } const more = uniq(a.opts.filter((o) => !used.has(o.id)));
  if (S.page) return more.map((o) => opt(o)).concat([{ page: 0, label: 'go back to the first list', cost: 'nothing', danger: '' }]); if (more.length) l.push({ page: 1, label: `something else (${more.length} more)`, cost: 'only shows the list', danger: '' }); return l;
}
// a card of the story names people the way the street does, by the first name alone: whoever has not been met yet is named in full, with what he is
const FIRST = new Map();
const firsts = (D) => { if (!FIRST.size) { const n = {}; for (const p of D.ids) (n[D.people[p].name?.split(' ')[0] ?? ''] ??= []).push(p); for (const k in n) if (n[k].length === 1 && /^[A-Z][a-z]+$/.test(k) && k !== D.tell.me) FIRST.set(k, n[k][0]); } return FIRST; };
function inFull(D, t, s) { for (const [k, p] of firsts(D)) { if (t.met.has(p) || !t.T.who[p] || !s.includes(k)) continue; const re = new RegExp(`\\b${k}\\b(?! [A-Z])('s)?`); if (!re.test(s)) continue; s = s.replace(re, (_, z) => `${t.plain(p)}${z ?? ''} (${t.T.who[p]})`); t.met.add(p); } return s; }
// ---- one turn ----
export function view(D, G) {
  const { W, S } = G, a = S.over ? null : runOn(W, D, S), t = teller(W, D); S.named = []; for (const p of S.met) t.met.add(p); t.at(W.now); const out = [], end = S.days * DAY + 300; if (!a || W.now >= end) S.over = true;
  const at = W.me.where.at ? t.pl(W.me.where.at) : 'on the way', M = W.money, rent = W.firm?.rent;
  const e0 = a?.a?.e, q = a && a.kind !== 'free' ? say(W, D, t, a, { knowsPaper: (d) => (W.heardTalk ? Object.keys(W.heardTalk).some((k) => k.startsWith(d + '|')) : false), hope: a.kind === 'scene' ? hope(W, D, a) : 0 }) : null, news = since(W, D, t, S, q && !hisAnswer(W, D, e0) ? e0 : null); void rent; t.at(W.now);
  const ash = W.me.where.at && W.log.findLast((e) => e.k === 'burns' && e.at === W.me.where.at && W.now - e.m < 21 * DAY), smells = ash && (S.ash ??= {})[ash.id] !== dayOf(W.now); if (smells) S.ash[ash.id] = dayOf(W.now);
  out.push(`${day(W.now).toUpperCase()}, ${t.date(dayOf(W.now))}, ${hhmm(W.now)}. ${cap(at)}. ${cap(SKY[weather(D, W.seed, W.now)] ?? '')}. He has ${gbp(M.pocket + (M.dirty ?? 0))} on him${M.dirty >= 500 ? ` (${gbp(M.dirty)} of it no fare explains)` : ''} and ${gbp(M.tin)} in the tin at the office${(M.night ?? 0) >= 500 ? `, with ${gbp(M.night)} beside it that no fare explains` : ''}${(M.bank ?? 0) > 0 ? `, and ${gbp(M.bank)} at the bank` : ''}.`);
  if (smells) out.push('', `It smells of wet ash ${t.X.at[at] ?? 'at ' + at}. ${{ 'one room': 'One room has been boarded up', 'a door and a floor': 'A door and a floor are boarded up', 'the whole of it': 'Hardly anything stands' }[ash.n.how] ?? 'Part of it has been boarded up'} since the fire on ${NAMES[wday(ash.m)]}${W.now - ash.m > 6.5 * DAY ? ', ' + t.date(dayOf(ash.m)) : ''}.`);
  if (news.length) out.push('', 'Since then:', ...news.slice(-14).map((s) => '  ' + s)); if (S.over) { out.push('', `The ${S.days === 7 ? 'week' : S.days + ' days'} ${S.days === 7 ? 'is' : 'are'} over.`, '', look(W, D, 'money', t), '', look(W, D, 'people', t)); const h = byClock(W, hanging(W, D, t, W.now + 1)); out.push('', (h.length ? `What is still to come: ${h.join('; ')}.` : 'Nothing is agreed for the days to come.') + inHand(W, D, t)); S.menu = []; return done(); }
  let menu; if (q) { const z0 = W.log[W.index[e0]], g = goesBack(W, D, S, z0 && W.deeds[a.a?.d] && !z0.n?.deed ? { ...z0, n: { ...z0.n, deed: a.a.d } } : z0 ?? (a.a?.d ? { v: 2, k: a.kind, n: { deed: a.a.d }, b: [] } : a.a?.id && W.matters[a.a.id] ? { v: 2, k: a.kind, mt: a.a.id, n: { deed: W.matters[a.a.id].d[0] }, b: [] } : null)); { const z = inFull(D, t, t.intro(q.q)) + (q.m ? ' ' + inFull(D, t, t.intro(q.m)) : ''); out.push('', z); S.q = parts(z).map(bare); } if (g) out.push(g); out.push('', 'What does Frank do?'); menu = q.opts; if (e0) S.told.push(e0); if (S.told.length > 80) S.told.shift(); }
  else { S.q = null; const h = byClock(W, hanging(W, D, t, W.now + 1)); t.at(W.now); { const k = a.opts.find((o) => o.do === 'heads.keep'), u = k && W.dues[k.a.due], p = u && (u.who === D.roles.me ? u.to : u.who); if (u && D.people[p] && !h.some((s) => s.includes(t.plain(p)))) h.unshift(`${t.nm(p)} ${t.when(u.at)}, at ${t.pl(u.place)}`); } out.push('', 'His time is his own.' + (h.length ? ' What he knows is coming: ' + h.join('; ') + '.' : ' Nobody waits for him.') + inHand(W, D, t), '', 'What does Frank do?'); menu = menuFree(W, D, t, S, a); }
  if (q) for (const o of menu) o.label = inFull(D, t, o.label); S.menu = menu.map(({ id, macro, page, label }) => ({ id, macro, page, label })); S.had = a.kind === 'free' ? pressing(a) : []; S.kind = a.kind; menu.forEach((o, i) => { const c = tidy(o.cost), g = tidy(o.danger), none = (z) => !z || /^nothing( now)?$/.test(z); out.push(`  ${i + 1}. ${cap(tidy(o.label))}.${none(c) && none(g) ? '  [costs nothing, risks nothing]' : `${`  [${none(c) ? 'costs nothing' : c}]`}${none(g) ? '' : `  [${g}]`}`}`); }); G.bare = menu.filter((o) => o.bare).map((o) => `${a.kind}|${a.w ?? ''}|${o.id}`); return done();
  function done() { S.seen = W.log.length; S.met = [...t.met]; return out.join('\n'); }
}
const tidy = (s) => (s ?? '').trim().replace(/[.;: ]+$/, '');
const round = (p) => { const s = p >= 2000 ? 500 : p >= 500 ? 100 : 10; return Math.round(p / s) * s; };
const hope = (W, D, a) => { const r = D.deeds.rows.find((z) => z.id === a.a.row); const h = r ? Math.round(brings(W, D, r, a.a.at ?? a.at)) : 0; return h >= 2000 ? Math.round(h / 500) * 500 : h; };
// the bigger job he has taken on: what lies where, until when, and what is still to be seen to
// after midnight the day he counts in is still the evening before: what is 'tomorrow' for him then is today by the clock at the top
const byClock = (W, l) => (minOf(W.now) < 301 ? l.map((s) => s.replace(/\btomorrow\b/g, 'today')) : l);
// what he has passed over three times is not put before him again for two days: it stands on the second list
const TIRES = /^(hold\.buy|deeds\.|life\.call|phone\.ring|hold\.lend|crew\.go|gear\.)/, tag = (o) => (o.do === 'hold.buy' ? o.do : o.id), tired = (W, S, o) => TIRES.test(o.do ?? '') && !(o.do === 'life.call' && o.sign) && S.tired?.[tag(o)] > W.now;
function passes(W, S, id) { S.pass ??= {}; S.tired ??= {}; for (const x of S.menu) { const o = W.ask.opts.find((z) => z.id === x.id); if (!o || x.macro || !TIRES.test(o.do ?? '')) continue; const k = tag(o); if (x.id === id) { S.pass[k] = 0; continue; } S.pass[k] = (S.pass[k] ?? 0) + 1; if (S.pass[k] >= 3) { S.pass[k] = 0; S.tired[k] = Math.round(W.now + 2 * DAY); } } }
// a call over the radio, or somebody in the back of the cab: when that is said he drives on, as he had meant to
const goesOn = (W) => ['word', 'fare', 'ridehead'].includes(W.ask.kind) || (W.ask.kind === 'thread' && (W.ask.a?.phone === 'radio' || !W.me.where.at));
export function take(D, G, n) {
  const { W, S } = G, o = S.menu?.[n - 1]; if (!o) return false; if (o.page != null) { S.page = o.page; return true; } S.page = 0; S.n++; const m = Math.round(W.now), key = `${m}.${W.ask.kind}.${o.id}`; S.turns++; S.said[key] = { m, label: o.label.replace(/\.$/, ''), turn: S.turns, kind: W.ask.kind, with: W.ask.who && !['free', 'scene', 'bignight', 'bigplan'].includes(W.ask.kind) ? teller(W, D).plain(W.ask.who) : undefined, at: ['scene', 'bignight'].includes(W.ask.kind) && W.me.where.at ? teller(W, D).pl(W.me.where.at) : undefined, dull: !!o.macro || /^(life|phone|fares|gear|firm|heads|foe\.see|hold\.debt)\b/.test(W.ask.opts.find((z) => z.id === o.id)?.do ?? '') || (W.ask.kind === 'word' && o.id !== 'stay away') || (W.ask.kind === 'bigplan' && !/^ask |^borrow/.test(o.id)) || W.ask.kind === 'ready' || undefined }; const f = W.ask.kind === 'free' && W.ask.opts.find((z) => z.id === o.id); if (W.ask.kind === 'free') passes(W, S, o.id); if (f) { S.said2 ??= {}; for (const k in S.said2) S.said2[k] *= 0.8; S.said2[f.do] = (S.said2[f.do] ?? 0) + 1; }
  S.macro = o.macro ? { ...o.macro, from: W.now, had: S.had ?? [] } : S.left?.do === 'drive' && goesOn(W) ? { ...S.left, had: null } : null; S.left = null; answer(W, D, o.id); return true;
}
export const keepGame = (G) => JSON.stringify({ W: save(G.W), S: G.S }), openGame = (D, s) => { const j = JSON.parse(s); return { W: load(D, j.W), S: j.S }; };
async function main() {
  const [name, cmd, ...more] = process.argv.slice(2); if (!name || !/^[\w-]+$/.test(name)) { console.log('node play/hand.mjs <game> new [seed]   |   node play/hand.mjs <game> <number>'); return; }
  const D = loadTown(), file = OUT + name + '.json', log = OUT + name + '.log', write = (s) => fs.appendFileSync(log, s + '\n'); fs.mkdirSync(OUT, { recursive: true }); let G;
  if (cmd === 'new') { G = fresh(D, Number(more[0] ?? 1), Number(more[1] ?? 7)); fs.writeFileSync(log, ''); const s = `${D.hand.opening.join('\n')}\n\n${view(D, G)}`; G.S.shown = s; console.log(s); write(s); fs.writeFileSync(file, keepGame(G)); return; }
  if (!fs.existsSync(file)) { console.log(`There is no game called ${name}. Begin one: node play/hand.mjs ${name} new`); return; } G = openGame(D, fs.readFileSync(file, 'utf8'));
  if (cmd === undefined || cmd === 'show') { console.log(G.S.shown); return; } if (['people', 'money', 'diary'].includes(cmd)) { const t = teller(G.W, D); for (const p of G.S.met) t.met.add(p); console.log(look(G.W, D, cmd, t)); return; }
  const n = Number(cmd), note0 = more.join(' ').trim(), at0 = { m: Math.round(G.W.now), kind: G.W.ask?.kind, who: G.W.ask?.who ?? null, label: G.S.menu?.[n - 1]?.label }; if (G.S.over) { console.log('This game is over.'); return; } if (!Number.isInteger(n) || !take(D, G, n)) { console.log(`Give one of the numbers from 1 to ${G.S.menu.length}.`); return; }
  if (note0) (G.S.notes ??= []).push({ ...at0, note: note0 }); /* what the player says of the choice, for whoever looks at the game afterwards */ const s = view(D, G); G.S.shown = s; write(`\n> ${n}${note0 ? '   (' + note0 + ')' : ''}\n\n${s}`); console.log(s); fs.writeFileSync(file, keepGame(G));
}
if (process.argv[1]?.endsWith('hand.mjs') && !process.argv[1].includes('check')) await main();
void mins;
