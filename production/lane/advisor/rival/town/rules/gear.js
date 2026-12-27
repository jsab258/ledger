// Getting ready, and getting rid. Two things go under the coat; a third lies in the boot; the rest stays at the office. A torch
// halves the search and shows at the window. What could speak against him goes down a drain or into the dock.
// Owns: gear.
import { DAY, dayOf, minOf, isDark } from './time.js';
import { metres, outdoors } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, alive, asleep } from './people.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as T from './things.js';
export const start = (W) => { W.gear = { night: -1, drains: 0 }; };
const ARMS = ['gun', 'blade', 'cosh'], TOOLS = ['torch', 'crowbar', 'picks'], home = (W, D) => [D.roles.office, D.roles.flat, D.roles.yard].includes(W.me.where.at);
export const OFFERS = [
  (W, D) => { const x = minOf(W.now), d = dayOf(W.now - 6 * 60); if (!isDark(D, W.now) || x > 23 * 60 + 40 || x < 960 || !home(W, D) || W.gear.night === d || (!W.me.kit.length && !W.me.coats.includes('dark')) || W.nextWord(W) - W.now < 15) return []; return [{ id: 'gets ready', do: 'gear.ready', a: {}, f: { mins: 1, risk: -0.05, tag: 'careful' } }]; },
  // a thing that could speak against him: down a drain, off the quay
  (W, D) => { const k = W.me.kit.find((q) => [...ARMS, 'crowbar'].includes(q) && W.me.did['used|' + q] > W.now - 3 * DAY); if (!k || W.nextWord(W) - W.now < 40) return []; return [{ id: 'gets rid of the ' + k, do: 'gear.rid', a: { k }, f: { mins: 20, risk: (k === 'gun' ? -0.4 : -0.2) - 0.1 * W.law.stage, gain: k === 'gun' ? -900 : -100, tag: 'sly' } }]; },
];
export const DO = {
  'gear.ready': (W, D, a, b) => { W.gear.night = dayOf(W.now - 6 * 60); const kit = W.me.kit, dark = W.me.coats.includes('dark'), tools = TOOLS.filter((k) => kit.includes(k)), arm = ARMS.find((k) => kit.includes(k)), coat = dark ? 'the dark coat' : 'his jacket', o = [{ id: `${coat} and empty hands`, a: { on: [], dark }, f: { risk: -0.06, tag: 'careful' } }]; if (tools.length) o.push({ id: `${coat}, ${tools.slice(0, 2).join(' and ')}`, a: { on: tools.slice(0, 2), dark }, f: { risk: -0.02, gain: 250, heat: 0.03, tag: 'deed' } }); if (arm) o.push({ id: `${coat} and the ${arm}`, a: { on: [arm, tools[0]].filter(Boolean), dark }, f: { hurt: -0.08, heat: 0.12, risk: 0.03, tag: 'violent' } }); o.push({ id: 'as he is', a: { on: null, dark: false }, f: { tag: 'plain' } }); put(W, { kind: 'ready', at: W.me.where.at, a: { b }, opts: o }); },
  'gear.rid': (W, D, a, b) => Me.steps(W, [{ go: D.roles.water.slice().sort((p, q) => metres(D, W.me.where.at, p) - metres(D, W.me.where.at, q) || (p < q ? -1 : 1))[0] }, { run: 'gear.drops', a: { ...a, b } }]),
};
export const RUN = { 'gear.drops': (W, D, a) => { const at = W.me.where.at, l = D.ids.filter((p) => { const w = where(W, D, p); return w.at && alive(W, p) && !asleep(W, D, p) && outdoors(D, w.at) && metres(D, w.at, at) <= 30; }), who = l.find((p) => chance(W, `drops|${p}|${Math.round(W.now)}`) < 0.2), e = note(W, { r: 'gear.rid', k: 'drops.it', who: D.roles.me, at, n: { what: a.k, saw: who }, b: [a.b], v: 1 }); Me.loseKit(W, a.k); W.gear.drains++; use(W, 'gear.rid'); if (who) M.learn(W, D, who, { d: W.newDeed(W, D, { k: 'drops', by: D.roles.me, on: null, at, sev: 0.15, e, quiet: 1 }), how: 'saw', from: who, at: where(W, D, who).at, sure: 0.7, who: W.knows[who] ? 4 : 3, e }); Me.stay(W, 3, 'by the water'); } };
export const ANSWER = { ready: (W, D, ask, o, b) => { if (o.a.on) Me.set(W, 'on', o.a.on); const boot = W.me.kit.find((k) => !(o.a.on ?? []).includes(k)) ?? null; if (o.a.on) Me.set(W, 'boot', boot); if (o.a.dark) Me.wear(W, 'dark'); note(W, { r: 'gear.ready', k: 'gets.ready', who: D.roles.me, at: ask.at, n: { on: Me.onMan(W).join(' and ') || undefined, coat: W.me.coat, boot: boot ?? undefined }, b: [ask.a.b, b], v: 1 }); if (boot) use(W, 'gear.boot'); if (Me.onMan(W).includes('torch')) use(W, 'gear.torch'); Me.stay(W, 1, 'gets ready'); } };
export const settleDay = (W, D) => { void D; const day = ['overcoat', 'decent', 'jacket'].find((c) => W.me.coats.includes(c)); if (W.me.coat === 'dark' && day) { Me.wear(W, day); use(W, 'gear.daycoat'); } };
export { DAY, plan, T };
