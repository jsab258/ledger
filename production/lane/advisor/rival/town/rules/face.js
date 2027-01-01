// An answer at once. Whatever he does before somebody's eyes is answered before he has turned round: by the one it is done to, or
// by whoever stands by. How, lies in that one: the temper, how he stands to him, whether he knows who it was, and what he means to
// do about it; so what he sees there is true, and he can still do something about it. And nothing is held up to him for ever: a
// deed comes back three times at most, each time from other eyes. One of the three places is kept for the one it was done to, one
// for the law; whoever finds none left, or has had it out with him already, does what he does without coming to him with it.
// Owns: face.
import { DAY, isDark } from './time.js';
import { metres, outdoors } from './map.js';
import { note, use, chance, put } from './record.js';
import { where, alive, asleep } from './people.js';
import { move, out, onHim } from './purse.js';
import { like, scare, tie } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as T from './things.js';
import * as Mt from './matters.js';
import { RUN as HEADS } from './heads.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, N = (D) => D.face.n;
export const start = (W) => { if (on(W, 'face')) W.face = { back: {}, used: {}, by: {}, k: 0, asked: -1e9, deeds: {} }; };
const officer = (D, p) => D.roles.officers.includes(p), his = (W, D, p) => D.roles.firm.includes(p) || !!W.crew?.men[p];
// ---- who has held it up to him already ----
const src = (W, e) => (e.k === 'told.of' ? W.log[W.index[e.n?.of]] : null), loser = (D, x) => (D.people[x.on] ? x.on : D.place[x.at]?.owner ?? null);
function voice(W, D, e, d) {
  const B = D.face.back, me = me0(D), s = src(W, e); if (s) return s.k === 'why.known' ? orLaw(D, behindIt(W, s)) : !s.who || s.who === me ? null : officer(D, s.who) ? 'law' : s.who;
  if (e.k === 'shows') return ['comment', 'confront'].includes(e.n.step) && W.ask?.kind === 'look' && W.ask.a.e === e.id ? e.who : null; if (B.own.includes(e.k) || (e.k === 'answer' && e.n?.early)) return null; if (e.k === 'paper') return d && e.n.face === d ? 'law' : 'paper'; /* a drawing of his face is the police's */ if (e.k === 'why.tells' && e.n?.asked) return null; if (e.k === 'thread' && e.n.row === 'near.word') return 'law'; if (B.law.includes(e.k)) return 'law'; if (e.k === 'shuts.door' && (W.why || e.n?.after || e.n?.mute)) return null; /* that is said by whoever tells him why */ if (e.k === 'lets.lie' && e.n?.after) return null; if (['why.tells', 'why.known'].includes(e.k)) return orLaw(D, behindIt(W, e)); if (B.to.includes(e.k)) return officer(D, e.to) ? 'law' : e.to ?? null;
  if (e.who && officer(D, e.who)) return 'law'; if (/^(law|court|squad)\./.test(e.r) && (!e.who || e.who === me)) return 'law'; return e.who && e.who !== me ? e.who : null;
}
// a plan of the others that is made of something he did names it as well
export const plots = (W, D, e) => (e.n?.plan && e.n.about && D.face.back.plots.includes(`${e.n.plan}.${e.n.step}`) ? e.n.about : null);
const orLaw = (D, p) => (p && officer(D, p) ? 'law' : p);
const behindIt = (W, e) => W.why?.list[(e.b ?? []).find((b) => W.why.list[b])]?.p ?? null;
const named = (W, D, e) => { const s = src(W, e) ?? e, n = s.n ?? {}; if (n.mute || n.f?.mute || (s.k === 'thread' && !D.face.back.rows.some((r) => r === n.row || (r.endsWith('.') && String(n.row).startsWith(r))))) return []; return [...new Set([n.deed, n.d, n.f?.hotdeed, s.k === 'paper' ? n.face : null, plots(W, D, s), ...(Array.isArray(n.deeds) ? n.deeds : []), ...(Array.isArray(n.with) ? n.with.map((q) => q[2]) : [])])].filter((d) => W.deeds[d]?.by === me0(D) && W.now - W.deeds[d].m > N(D).after); };
// whatever is said to him, and by whom: each deed of his that it names
export function brought(W, D, e) { const me = me0(D); if ((e.v ?? 0) < 1 || !(e.to === me || e.who === me || e.here?.includes(me) || e.k === 'paper') || ['face', 'face.says', 'face.twice'].includes(e.k)) return []; return named(W, D, e).map((d) => [d, (Array.isArray(e.n?.with) && e.n.with.find((q) => q[2] === d)?.[0]) || voice(W, D, e, d)]).filter((q) => q[1]); }
function voices(W, D, e) { for (const [d, v] of brought(W, D, e)) { const g = ((W.face.back[d] ??= {})[v] ??= { m: Math.round(e.m), n: 0 }); g.last = Math.round(e.m); g.n++; } }
// may this one still come to him with it? the law always may; whoever has said it once does not say it again; and whoever is on his way to him with it has
// taken his place already
const kept = (W, D, d, v) => { const x = W.deeds[d], l = W.face.back[d] ?? {}, o = loser(D, x), age = W.now - x.m; return (v !== 'law' && !l.law && !x.settled && x.sev >= N(D).law_sev ? 1 : 0) + (o && o !== v && o !== me0(D) && !officer(D, o) && alive(W, o) && !l[o] && age < N(D).own_days * DAY ? 1 : 0) + (W.near?.p && !W.near.lost && W.near.p !== v && W.near.p !== o && !l[W.near.p] && W.near.due.some((q) => q.d === d) ? 1 : 0); };
export function mayRaise(W, D, v, d, sets) {
  if (!W.face) return true; const x = W.deeds[d]; if (!x || x.by !== me0(D)) return true; const l = W.face.back[d] ?? {}; if (v === 'law' || officer(D, v)) return !x.settled || !!l.law || Object.keys(l).length < N(D).voices; /* what a court has done with is no more to the police than to others */ for (const k in l) if (!l[k].n && W.now - l[k].last > N(D).way * DAY) delete l[k];
  if (!sets && W.now - x.m < N(D).fresh) return false; if (l[v]) { if (l[v].n) return false; if (sets) l[v].last = Math.round(W.now); return true; } const ok = Object.keys(l).length + kept(W, D, d, v) < N(D).voices; if (!ok) use(W, 'face.enough'); else if (sets) (W.face.back[d] ??= {})[v] = { m: Math.round(W.now), n: 0, last: Math.round(W.now) }; return ok;
}
const hadIt = (W, v, d) => !!W.face?.back[d]?.[v]?.n && W.now - W.face.back[d][v].last >= 180;
// ---- what he means to do about it: that stands already when he opens his mouth ----
const matter = (W, D, p, d) => Object.values(W.matters).find((q) => q.open && q.by === p && q.d.includes(d) && (q.on === me0(D) || !q.on)) ?? null;
const stateOf = (W, D, p, d) => { const x = W.deeds[d]; return x.rep?.[p] ? 'law' : matter(W, D, p, d) ? 'matter' : (W.fear[p] ?? 0) >= 0.45 ? 'cowed' : M.has(W, p, d)?.grumble ? 'small' : 'none'; };
const within = (x, r) => x >= r[0] && x <= r[1];
function fits(W, D, c, p, z) {
  const t = D.people[p].temper; for (const k in c) { const v = c[k]; if (['law', 'nerve', 'greed', 'grudge', 'mouth'].includes(k)) { if (!within(t[k], v)) return false; } else if (k === 'regard' ? !within(W.regard[p] ?? 0, v) : k === 'fear' ? !within(W.fear[p] ?? 0, v) : k === 'who' ? !within(z.who ?? 4, v) : k === 'st' ? !v.includes(z.st) : k === 'rival' ? (D.people[p].kind === 'rival_man') !== v || (!!W.weeks && v && (z.who ?? 4) < 3) /* whoever has not seen his face has nothing to greet */ : k === 'his' ? his(W, D, p) !== v : k === 'tie' ? (!!z.on && z.on !== p && tie(D, p, z.on) >= 0.4) !== v : !!z[k] !== v) return false; } return true;
}
// one line out of many, the least worn first, and never twice the same from the same mouth while there is another
function pick(W, D, by, g, p, z) { const F = W.face, mine = F.by[p] ?? []; const all = D.face.rows.filter((r) => r.by === by && (r.g.includes(g) || r.g.includes('*')) && !!z.out === !!r.c?.out && fits(W, D, r.c ?? {}, p, z)), rested = W.weeks ? all.filter((r) => W.now - (F.last?.[r.id] ?? -1e9) > 2 * DAY) : all; return (rested.length ? rested : all).map((r) => [r.w * Math.pow(0.55, F.used[r.id] ?? 0) * (mine.includes(r.id) ? 0.15 : 1) * (0.6 + 0.8 * chance(W, `face|${r.id}|${p}|${Math.round(W.now)}`)), r]).sort((a, b) => b[0] - a[0] || (a[1].id < b[1].id ? -1 : 1))[0]?.[1] ?? null; }
function says(W, D, r, p, z, x) { const F = W.face, n = F.used[r.id] ?? 0; F.used[r.id] = n + 1; if (W.weeks) (F.last ??= {})[r.id] = Math.round(W.now); (F.by[p] ??= []).push(r.id); use(W, 'face.' + (r.id.includes('.') ? r.id.split('.')[0] : 'on')); return note(W, { r: 'face.answers', k: 'face', who: p, to: me0(D), at: where(W, D, p).at, n: { row: r.id, f: n % r.t.length || undefined, on: z.on && z.on !== p ? z.on : undefined, ...x.n }, here: z.far || !where(W, D, p).at ? undefined : [me0(D)], knows: x.knows, b: x.b, v: x.v ?? 2 }); }
// ---- a deed before somebody's eyes ----
const GONE = new Set(['gets.away', 'run.down', 'wakes', 'turned.out', 'arrested', 'wrecked']);
const near = (W, D, p, at, how) => { const w = where(W, D, p); if (how === 'felt' && (w.at === at || !w.at)) return 'here'; if (how !== 'saw' || (w.at === at && w.kept)) return null; return w.at === at && !asleep(W, D, p) ? 'here' : 'far'; };
function react(W, D, x) {
  const F = W.face, me = me0(D), at = W.me.where.at; if (!at || at !== x.at || W.now - x.m > 2 || Me.held(W) || F.deeds[x.id]) return; const i = W.index[x.e] ?? W.log.length; /* the line itself says that the other took fright, and what he did then */ if (W.log[i]?.n?.then === 'takes fright') { F.deeds[x.id] = 1; use(W, 'face.fright'); return; } if (W.log.slice(i).some((e) => GONE.has(e.k) && (e.who === me || !e.who))) { use(W, 'face.gone'); return; } if (F.now === Math.round(W.now) && F.on === (x.on ?? x.at)) return;
  const l = D.ids.filter((p) => p !== me && !x.men.includes(p) && alive(W, p)).map((p) => { const h = M.has(W, p, x.id); return [p, h, h && near(W, D, p, at, h.how)]; }).filter(([, h, n]) => h && n && ['felt', 'saw'].includes(h.how) && W.now - h.m <= 2); if (!l.length) return;
  const victim = l.find(([p, h]) => p === x.on && h.how === 'felt'), rest = l.filter((q) => q !== victim).map((q) => [(q[2] === 'here' ? 2 : 0) + (officer(D, q[0]) ? 3 : 0) + (x.on && tie(D, q[0], x.on) >= 0.4 ? 1.5 : 0) + (W.deeds[x.id].rep?.[q[0]] ? 1 : 0) + D.people[q[0]].temper.mouth + 0.6 * Math.abs(W.regard[q[0]] ?? 0) + chance(W, `face.who|${x.id}|${q[0]}`), q]).sort((a, b) => b[0] - a[0] || (a[1][0] < b[1][0] ? -1 : 1)).map((q) => q[1]);
  const down = (p) => W.hurt[p]?.lvl >= 3 && W.hurt[p].until > W.now, [p, h, n] = victim ?? rest.find((q) => !down(q[0])) ?? rest[0], out0 = outdoors(D, at), won = !W.log.slice(i, i + 1).some((e) => /fails|share\.no|unpaid|will\.not/.test(e.k)), z = { who: h.who, st: stateOf(W, D, p, x.id), win: won, hurt: (W.hurt[p]?.lvl ?? 0) >= 2 && W.hurt[p].until > W.now, out: down(p), inn: !out0, pin: n === 'far' && !!where(W, D, p).at && !outdoors(D, where(W, D, p).at), on: D.people[x.on] ? x.on : null, dark: isDark(D, W.now), officer: officer(D, p), far: n === 'far' }, by = p === victim?.[0] ? 'on' : n === 'far' ? 'far' : 'seen';
  F.deeds[x.id] = 1; F.now = Math.round(W.now); F.on = x.on ?? x.at; const q = matter(W, D, p, x.id), free = !W.ask && where(W, D, p).at === at && !W.me.steps.some((s) => s.run) && by !== 'far' && W.now - F.asked > N(D).every && !(W.mustBe(W)?.at - W.now < 40), friend = free && !down(p) && by === 'seen' && h.who === 4 && x.sev >= 0.3 && (his(W, D, p) || (W.regard[p] ?? 0) >= N(D).friend) && !officer(D, p), r = friend ? D.face.rows.find((k) => k.id === 's.hadtobe') : pick(W, D, by, x.k, p, z); if (!r) return; if (friend) F.used[r.id] = 0;
  const e = says(W, D, r, p, z, { n: { deed: x.id, st: z.st === 'none' ? undefined : z.st }, knows: [x.id], b: [x.e, q?.e] }); if (!free) return; const a = { p, d: x.id, e, q: q?.on === me ? q.id : null }, back = by === 'on' ? given(W, D, x, p) : null;
  if (friend) { F.asked = W.now; put(W, { kind: 'face', who: p, at, a: { ...a, s: 'friend' }, opts: [{ id: 'say how it was', f: { warm: 0.03, tag: 'open' } }, { id: 'say that it had to be', f: { warm: D.people[p].temper.law < 0.45 ? 0.02 : -0.04, tag: 'cold' } }, { id: 'say nothing', f: { warm: -0.02, tag: 'mild' } }] }); return; }
  if (by === 'on' && !down(p) && h.who === 4 && (a.q || back)) { F.asked = W.now; put(W, { kind: 'face', who: p, at, a: { ...a, back, s: 'matter' }, opts: [{ id: 'leave it at that', f: { tag: 'plain' } }, ...(a.q ? [{ id: 'have it out at once', f: { risk: 0.05, know: 0.2, tag: 'early' } }] : []), ...(back ? [{ id: 'give it back', f: { gain: -back.worth, warm: 0.12, risk: -0.1, tag: 'kind' } }] : [])] }); }
}
// what he could put back into that one's hand here and now
const CASH = new Set(['holdup', 'mug', 'pocket', 'till']);
function given(W, D, x, p) { const t = T.ofDeed(W, x.id).find((k) => !k.gone && k.by === me0(D) && k.at === 'with him'); if (t) return { thing: t.id, what: t.what, worth: t.worth ?? 0 }; const pence = CASH.has(x.k) && x.loss > 0 ? Math.min(x.loss, onHim(W)) : 0; return pence >= 100 && p ? { pence, worth: pence } : null; }
// ---- what he does to somebody without its being a deed ----
function acts(W, D, e) {
  const F = W.face, me = me0(D), p = e.to, at = W.me.where.at; if (e.who !== me || !D.people[p] || (e.v ?? 0) < 1 || !at || where(W, D, p).at !== at || asleep(W, D, p) || !alive(W, p) || Me.held(W) || D.face.tells.kinds.includes(e.k) || (e.b ?? []).some((b) => { const q = W.log[W.index[b]]; return q && q.m >= e.m - 2 && D.face.tells.kinds.includes(q.k); }) || (F.last?.[0] === p && W.now - F.last[1] < 30)) return; const x = W.holds[me]?.at(-1); if (x && W.deeds[x.d]?.e === e.id) return;
  if (e.n?.sore) return; const d = (W.close[p] ?? []).filter((k) => k[2] === e.id).reduce((s, k) => s + k[1], 0), own = D.face.rows.some((r) => r.by === 'act' && r.g.includes(e.k)), g = own ? e.k : Math.abs(d) >= N(D).near ? (d > 0 ? '+' : '-') : null; if (!g) return; const h = e.n?.deed ? M.has(W, p, e.n.deed) : null, z = { held: !!h && h.m < e.m - 1, inn: !outdoors(D, at), dark: isDark(D, W.now), st: 'none' }, r = pick(W, D, 'act', g, p, z); if (!r) return; F.last = [p, W.now]; says(W, D, r, p, z, { n: { of: e.k }, b: [e.id], v: 1 });
}
// ---- whoever knows his face again says so once, unless he is coming with it anyway ----
function knows(W, D, e) { const p = e.who, d = e.n.deed, plain = !matter(W, D, p, d) && !officer(D, p) && mayRaise(W, D, p, d, true), L = D.face.lines[plain ? 'face.knows' : 'face.twice'], n = W.face.used.twice ?? 0; W.face.used.twice = n + 1; note(W, { r: 'face.again', k: plain ? 'face.knows' : 'face.twice', who: p, to: me0(D), at: e.at ?? where(W, D, p).at, n: { f: n % L.length || undefined, ...(plain ? { deed: d } : {}) }, knows: [d], b: [e.id], v: 2 }); }
export function sees(W, D, e) {
  const F = W.face; if (!F) return; voices(W, D, e); if (e.k === 'knows.face' && e.to === me0(D)) knows(W, D, e); const l = W.holds[me0(D)] ?? []; for (; F.k < l.length; F.k++) { const x = l[F.k].how === 'did' ? W.deeds[l[F.k].d] : null; if (x?.by === me0(D)) react(W, D, x); } acts(W, D, e);
}
export const ANSWER = { face: (W, D, ask, o, b) => {
  const a = ask.a, p = a.p, me = me0(D), x = W.deeds[a.d], t = D.people[p].temper, base = { r: 'face.says', k: 'face.says', who: me, to: p, at: ask.at, n: { how: o.id, deed: a.d }, knows: undefined, b: [a.e, b], v: 1 }; use(W, 'face.asked');
  if (o.id === 'leave it at that') { note(W, { ...base, v: 0 }); return; } if (o.id === 'have it out at once') { note(W, { ...base, v: 0 }); HEADS['heads.early'](W, D, { id: a.q, b }); return; }
  if (o.id === 'give it back') { const g = a.back, pays = g.pence ? out(W, g.pence, 'p:' + p, { dirty: true }) : [], ok = !(t.law >= 0.8 && x.sev >= 0.7), n = { ...base, k: 'face.back', n: { pence: g.pence, thing: g.what, deed: a.d, ok }, v: 2 }; if (!pays) return; const e = g.pence ? move(W, n, pays) : note(W, n); if (g.thing) { T.hand(W, g.thing, p, e); T.lose(W, g.thing, 'given back', e); } like(W, p, 0.14, e); if (ok) M.hush(W, p, a.d, e); const q = a.q && W.matters[a.q]; if (q?.open) Mt.shut(W, D, q, 'given back', e, 'has it back'); use(W, 'face.back'); return; }
  const e = note(W, base), ok = (W.regard[p] ?? 0) - 0.5 * x.sev >= 0; like(W, p, o.id === 'say nothing' ? -0.02 : o.id === 'say how it was' ? (ok ? 0.04 : -0.03) : t.law < 0.45 ? 0.02 : -0.05, e); if (o.id === 'say that it had to be') scare(W, D, p, 0.05); const z = { ok, st: 'none' }, r = pick(W, D, 'told', o.id, p, z); if (r) says(W, D, r, p, z, { b: [e], v: 1 });
} };
// a word on its way to him that would only hold up once more what he has been told often enough
const tooOften = (W, D, p, d) => { const g = W.face?.back[d]?.[p]; return !!W.face && !!W.deeds[d] && ((!!g && !g.n && W.now - g.last <= N(D).way * DAY) || !mayRaise(W, D, p, d)); };
const mutes = (W, D, id) => { const e = W.log[W.index[id]], d = e?.n?.deed; if (!W.face || !W.deeds[d] || W.deeds[d].by !== me0(D) || W.now - W.deeds[d].m <= N(D).after) return false; const v = voice(W, D, e, d); return !!v && !mayRaise(W, D, v, d, true); };
export const WIRE = { heldUp: (W, D, v, d) => { const b = W.face?.back[d]?.[v]; if (b) { b.n = (b.n ?? 0) + 1; b.last = Math.round(W.now); } }, mayRaise, hadIt, plots, tooOften, mutes, comesWith: (W, D, p, d) => !!matter(W, D, p, d) };
