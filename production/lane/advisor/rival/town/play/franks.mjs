// Five unlike Franks. Each weighs an answer by what it brings, what it risks and what kind of thing it is, and how much he
// has on his conscience this week; none of them sees anything a player could not see. The rules know nothing of this file.
import { rnd, DAY } from '../rules/time.js';
import { wayOf } from '../rules/town.js';
import { worth } from '../rules/purse.js';
import * as Pages from '../rules/pages.js';
import { dayOf } from '../rules/time.js';
// a player opens the Ledger once a day, looks up whoever stands before him, and asks his way where he has never been
const looksUp = (W, D, ask) => { if (!W.choices.length || dayOf(W.choices.at(-1)[0]) < dayOf(W.now)) Pages.all(W, D); if (['head', 'scene', 'visit', 'table', 'stop'].includes(ask.kind)) Pages.under(W, D, ask); };
const T = (o) => ({ work: 0.4, call: 0.3, lawful: 0.1, fast: 0, kind: 0.2, open: 0.1, plain: 0.1, plain2: 0, chase: 0, mild: 0, shady: 0, sly: 0, bold: 0, cold: -0.4, violent: -0.8, spite: -0.4, deed: 0, case: 0, fence: 0.6, hour: 3, keep: 1, early: 0.2, send: 0, pay: 0.2, haggle: 0.3, careful: 0.3, careless: -0.6, crew: 0.4, own: 0.5, story: 1.2, side: 0.6, ...o });
export const STYLES = {
  ordinary: { near: 1.6, new: 1.5, sore: 1.6, gain: 1, risk: 1.6, heat: 0.9, hurt: 1.1, warm: 6, know: 0.25, time: 0.006, shy: 1.1, tag: T({ deed: -0.35, crew: 0.7, own: 0.8, send: 0.3, sly: -0.25, pay: 0.4 }) },
  honest: { near: 12, wrong: 30, new: 0.8, gain: 0.9, risk: 4, heat: 6, hurt: 2, warm: 9, know: 0.2, time: 0.006, shy: 3, tag: T({ work: 0.9, call: 0.5, lawful: 0.8, kind: 0.6, open: 1, mild: 0.3, shady: -3, sly: -1, bold: -1.5, deed: -6, spite: -6, violent: -6, careless: -4, fence: -3, pay: 0.7, own: 0.9, crew: 0.4, send: -2, case: -2 }) },
  careful: { near: 2.6, new: 1.1, sore: 1.2, gain: 1.1, risk: 2.4, heat: 1, hurt: 1.8, warm: 5, know: 0.7, time: 0.004, shy: 0.8, tag: T({ work: 0.35, sly: 0.4, lawful: 0.2, plain: 0.2, careful: 1.6, careless: -4, plain2: -1.2, case: 0.5, early: 0.4, haggle: 0.5, deed: 0.1, send: 0.2 }) },
  brute: { near: 0.4, new: 0.7, sore: 4, gain: 1.2, risk: 0.3, heat: 0, hurt: 0.1, warm: 0.5, know: 0, time: 0.008, shy: 0.35, tag: T({ work: 0.1, call: -0.4, chase: 0.8, bold: 1.2, fast: 0.6, cold: 0.3, violent: 1, spite: 0.8, careful: -2, careless: 1.6, plain2: 0.2, pay: -1.2, haggle: -0.6, open: -0.5, kind: -0.3, keep: 0.8, sly: -0.2, own: 0.3, crew: 0.3 }) },
  boss: { near: 1.2, new: 0.9, sore: 1, gain: 1.4, risk: 1.4, heat: 0.4, hurt: 1.2, warm: 4, know: 0.4, time: 0.012, shy: 1.6, tag: T({ work: 0, call: 0.25, shady: 0.3, open: 0.2, send: 1.8, crew: 1.6, own: 1.5, deed: -0.9, early: 0.1, sly: 0.3, bold: 0.2 }) },
};
const NEED = (o, W) => { const f = o.f ?? {}; if (f.tag === 'sleep') return f.tired > 18 ? 9 : f.tired > 15.5 ? 2.6 : f.tired > 13.5 ? 0.6 : -1; if (f.tag === 'eat') return f.hungry > 9 ? 3 : f.hungry > 6 ? 1 : -0.2; if (f.tag === 'count') return 1.8; if (f.tag === 'wait') return -0.6; return 0; };
// what he reads in his Ledger before he chooses: is Friday covered, has he given his word for the next hour, how does the man stand to him, who saw him
const reads = (W, D) => { const m = Pages.page(W, D, 'money'), o = Pages.page(W, D, 'open').find((q) => q.word), people = Pages.page(W, D, 'people'); return { tight: m.short > 0 ? Math.min(1, m.short / 4500) * (m.days <= 2 ? 1 : 0.5) : 0, word: o?.at, of: (p) => people.find((q) => q.p === p) }; };
const byPage = (R, W, o) => { const f = o.f ?? {}; let v = 0; if (['work', 'fence'].includes(f.tag)) v += 0.5 * R.tight; if (R.word && f.mins && W.now + f.mins > R.word - 15 && f.tag !== 'hour') v -= 0.8; if (f.tag === 'call') { const q = R.of(o.a?.who); if (['avoid', 'refuse', 'confront'].includes(q?.last?.step)) v -= 0.4; if (q?.owes) v += 0.2; } return v; };
// how fresh his last bad acts are: the more of them in three days, and the nearer a cell was, the longer he lies low
const lately = (W, D) => { let s = 0; for (const k in W.done) { const h = (W.now - W.done[k]) / DAY; if (h < 3) s += 1 - h / 3; } const cell = W.met['law.custody'] ? W.log.findLast((e) => e.k === 'released' || e.k === 'arrested') : null; if (cell && W.now - cell.m < 5 * DAY) s += 1.5 * (1 - (W.now - cell.m) / (5 * DAY)); for (const r of Pages.page(W, D, 'reading')) if (W.now - W.deeds[r.d].m < 3 * DAY) s += 0.1 * Math.min(4, r.saw.length + r.said.length); return s; };
// a player tries what he has not tried yet: the first time of each kind of thing draws him, the second a little, the third hardly
const fresh = (s, ask, o, W) => (s.new ?? 0) * (ask.kind === 'free' ? 1 : 0.4) * Math.pow(0.35, W.tried?.[wayOf(ask, o)] ?? 0);
// what a sum is worth to him: ten pounds is much, the second hundred is less than the first; and to pay hurts a poor man more
const sum = (g, W) => { const x = Math.abs(g), v = x <= 2000 ? Math.sqrt(x) / 22 : 2.03 + 0.55 * Math.log(x / 2000); return g >= 0 ? Math.sqrt(x) / 22 : -v * (0.2 + 0.65 * Math.min(1, x / Math.max(3000, worth(W)))); };
// no two ordinary men are alike: each life leans a little its own way, by its seed
export function decide(style, ask, W, D) {
  looksUp(W, D, ask); const s = STYLES[style], own = (k, w = 0.7) => 1 - w / 2 + w * rnd(`${W.seed}|${style}|leans|${k}`), lean = (t) => (rnd(`${W.seed}|${style}|likes|${t}`) - 0.5) * 0.7; let best = null, bv = -1e9, low = null; const R = ask.kind === 'free' ? reads(W, D) : null;
  for (const o of ask.opts) { const f = o.f ?? {}; let v = s.gain * own('gain') * sum(f.gain ?? 0, W) + (s.sore ?? 0) * (f.sore ?? 0) - s.risk * own('risk', 1) * (f.risk ?? 0) - s.heat * own('heat', 1) * (f.heat ?? 0) - s.hurt * own('hurt') * (f.hurt ?? 0) + s.warm * own('warm') * (f.warm ?? 0) + s.know * own('know') * (f.know ?? 0) - s.time * Math.sqrt(f.mins ?? 0) + (s.tag[f.tag] ?? 0) + (['sleep', 'eat', 'count', 'wait', 'hour'].includes(f.tag) ? 0 : lean(f.tag)) + NEED(o, W) - (s.near ?? 0) * own('near', 1) * (f.near ?? 0) - (s.wrong ?? 0) * (f.wrong ?? 0); if (R) v += byPage(R, W, o); if (ask.kind === 'free' && ['deed', 'violent', 'spite', 'case', 'send'].includes(f.tag)) v -= s.shy * (low ??= lately(W, D)) * (f.tag === 'send' || f.tag === 'case' ? 0.35 : 1); v += fresh(s, ask, o, W); v += (rnd(`${W.seed}|${style}|${o.id}|${Math.floor(W.now / 60)}`) - 0.5) * 0.7; if (v > bv) { bv = v; best = o; } }
  if (best.a?.at && D.place[best.a.at]) Pages.asks(W, D, best.a.at); return best.id;
}
