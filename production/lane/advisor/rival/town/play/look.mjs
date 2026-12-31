// What Frank can look up without losing a minute: whom he knows and how they stand to him, what he has and owes, and what is in his diary.
//   node play/hand.mjs <game> people | money | diary
import { DAY, dayOf } from '../rules/time.js';
import { gbp, owed } from '../rules/purse.js';
import { stands } from '../rules/bonds.js';
import { alive } from '../rules/people.js';
import { page, told } from '../rules/pages.js';
import { teller, line, hanging, inHand, byHim, whyRow, tithe } from '../tell.mjs';
import { cap } from './say.mjs';
const HOW = { 'a friend': 'are friends', warm: 'like him well enough', civil: 'are civil to him', cool: 'do not care much for him', 'against him': 'cannot stand him' };
const ONE = { 'a friend': 'is a friend', warm: 'likes him well enough', civil: 'is civil to him', cool: 'does not care much for him', 'against him': 'cannot stand him' };
const l0 = (W, D) => page(W, D, 'people').map((q) => q.p).filter((p) => p !== D.roles.me && D.people[p] && alive(W, p));
// who thinks less of him than four days ago, and over what, where he was there when it was said or done
function cooler(W, D, t, l) {
  const rank = (r) => (r >= 0.6 ? 4 : r >= 0.4 ? 3 : r >= 0.2 ? 2 : r >= 0 ? 1 : 0), me = D.roles.me, out = [];
  for (const p of l) { const c = (W.close[p] ?? []).filter((z) => z[0] > W.now - 4 * DAY), was = W.regard[p] - c.reduce((s, z) => s + z[1], 0); if (!c.length || rank(was) <= rank(W.regard[p])) continue; const z = c.filter((q) => q[1] < 0).sort((a, b) => a[1] - b[1])[0], e = z && W.log[W.index[z[2]]]; if (!e) continue; const own = (e.who === me || e.to === me) && (e.v ?? 0) >= 1; t.at(W.now); out.push([z[1], `${cap(t.nm(p))} thinks less of him since ${t.when(z[0]).replace(/^(at|on) /, '')}${own ? '' : '; he does not know why'}.`]); }
  return out.sort((a, b) => a[0] - b[0]).slice(0, 4).map((z) => z[1]);
}
// short: the last page of a game that began in the middle names only those who are for him or against him
export function look(W, D, what, t = teller(W, D), short = false) {
  t.at(W.now); const me = D.roles.me, out = [];
  if (what === 'people') { const l = page(W, D, 'people').map((q) => q.p).filter((p) => p !== me && D.people[p] && alive(W, p)), by = {}; for (const p of l) (by[stands(W, p)] ??= []).push(p); { const s = byHim(W, D, t); if (s) out.push(s); } const men = Object.keys(W.crew.men); if (men.length && !short) out.push(`${t.list(men.map(t.nm))} ${men.length > 1 ? 'work' : 'works'} for him by the week.`); const S = W.street2, in_ = {}; for (const z in S?.known ?? {}) (in_[S.known[z]] ??= []).push(D.moods.streets[z].in); for (const k in in_) out.push(`${cap(t.list(in_[k]))} ${D.moods.words.now[k]}.`); for (const k in HOW) if (by[k]?.length && !(short && ['warm', 'civil', 'cool'].includes(k))) out.push(`${cap(t.list(by[k].slice(0, 14).map(t.nm)))}${by[k].length > 14 ? ` and ${by[k].length - 14} more` : ''} ${by[k].length > 1 ? HOW[k] : ONE[k]}.`); { const l = cooler(W, D, t, l0(W, D)); out.push(...(short ? l.slice(0, 2) : l)); } if (W.why) { const seen = new Set(); for (const r of told(W, D).map((z) => whyRow(W, D, t, z))) { const k = r?.replace(/ Frank has it from [^.]*\.$/, ''); if (!k || seen.has(k) || seen.size >= (short ? 3 : 6)) continue; seen.add(k); out.push(r); } } return out.filter(Boolean).join('\n') || 'He knows nobody yet.'; }
  if (what === 'money') { const m = page(W, D, 'money'), M = W.money, to = (l) => l.map((d) => `${gbp(d.pence)} to ${d.p === 'landlord' ? 'the landlord' : t.plain(d.p)}`), from = (l) => l.map((d) => `${t.plain(d.p)} ${gbp(d.pence)}`); out.push(`He has ${gbp(M.pocket)} on him${(M.dirty ?? 0) + (M.night ?? 0) > 0 || M.bank > 0 ? ',' : ' and'} ${gbp(M.tin)} in the tin${(M.dirty ?? 0) + (M.night ?? 0) > 0 ? ` and ${gbp((M.dirty ?? 0) + (M.night ?? 0))} that no fare explains` : ''}${M.bank > 0 ? `, and ${gbp(M.bank)} at the bank` : ''}.`, `The rent is ${gbp(m.rent)}, every Friday at eleven${m.cars ? `, and the cars and their drivers cost ${gbp(m.cars)}` : ''}.`); if (W.weeks && tithe(W, t)) out.push(tithe(W, t).trim()); if (m.owed.length) out.push(`They owe him: ${t.list(from(m.owed))}.`); if (m.owes.length) out.push(`He owes: ${t.list(to(m.owes))}.`); { const l = Object.entries(W.crew?.men ?? {}).filter(([, x]) => x.owed > 0); if (W.on && l.length) out.push(`Of the week's wages he still owes: ${t.list(l.map(([p, x]) => `${gbp(x.owed)} to ${t.plain(p)}`))}.`); } return out.join('\n'); }
  const h = hanging(W, D, t, W.now + 1); out.push(h.length ? 'What he knows is coming: ' + h.join('; ') + '.' : 'Nobody waits for him.'); { const j = inHand(W, D, t).trim(); if (j) out.push(j); } const did = W.log.filter((e) => e.who === me && (e.v ?? 0) >= 2 && e.m > (dayOf(W.now) - 2) * DAY).slice(-6); if (did.length) out.push('What he did lately:', ...did.map((e) => { t.at(e.m); return '  ' + line(e, t, W, D); })); return out.join('\n');
}
void owed;
