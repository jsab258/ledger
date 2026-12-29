// What Frank can look up without losing a minute: whom he knows and how they stand to him, what he has and owes, and what is in his diary.
//   node play/hand.mjs <game> people | money | diary
import { DAY, dayOf } from '../rules/time.js';
import { gbp, owed } from '../rules/purse.js';
import { stands } from '../rules/bonds.js';
import { alive } from '../rules/people.js';
import { page } from '../rules/pages.js';
import { teller, hanging } from '../tell.mjs';
import { cap } from './say.mjs';
const HOW = { 'a friend': 'are friends', warm: 'like him well enough', civil: 'are civil to him', cool: 'do not care much for him', 'against him': 'cannot stand him' };
const ONE = { 'a friend': 'is a friend', warm: 'likes him well enough', civil: 'is civil to him', cool: 'does not care much for him', 'against him': 'cannot stand him' };
export function look(W, D, what) {
  const t = teller(W, D); t.at(W.now); const me = D.roles.me, out = [];
  if (what === 'people') { const l = page(W, D, 'people').map((q) => q.p).filter((p) => p !== me && D.people[p] && alive(W, p)), by = {}; for (const p of l) (by[stands(W, p)] ??= []).push(p); const N = W.near; if (N?.p) out.push(cap(t.fill({ m: W.now, who: N.p, to: null, n: {} }, N.lost ? '{who} stood by him, and does not come any more.' : N.told ? `{who} stands by him. ${D.near.words.line[N.line]}` : N.e ? '{who} looks in on him.' : '')).trim()); const men = Object.keys(W.crew.men); if (men.length) out.push(`${t.list(men.map(t.nm))} ${men.length > 1 ? 'work' : 'works'} for him by the week.`); const S = W.street2, in_ = {}; for (const z in S?.known ?? {}) (in_[S.known[z]] ??= []).push(D.moods.streets[z].in); for (const k in in_) out.push(`${cap(t.list(in_[k]))} ${D.moods.words.now[k]}.`); for (const k in HOW) if (by[k]?.length) out.push(`${cap(t.list(by[k].slice(0, 14).map(t.nm)))}${by[k].length > 14 ? ` and ${by[k].length - 14} more` : ''} ${by[k].length > 1 ? HOW[k] : ONE[k]}.`); return out.filter(Boolean).join('\n') || 'He knows nobody yet.'; }
  if (what === 'money') { const m = page(W, D, 'money'), M = W.money, to = (l) => l.map((d) => `${gbp(d.pence)} ${t.plain(d.p)}`); out.push(`He has ${gbp(M.pocket)} on him, ${gbp(M.tin)} in the tin${(M.dirty ?? 0) + (M.night ?? 0) > 0 ? ` and ${gbp((M.dirty ?? 0) + (M.night ?? 0))} that no fare explains` : ''}${M.bank > 0 ? `, and ${gbp(M.bank)} at the bank` : ''}.`, `The rent is ${gbp(m.rent)}, every Friday at eleven${m.cars ? `, and the cars and their drivers cost ${gbp(m.cars)}` : ''}.`); if (m.owed.length) out.push(`They owe him: ${t.list(to(m.owed))}.`); if (m.owes.length) out.push(`He owes: ${t.list(to(m.owes))}.`); return out.join('\n'); }
  const h = hanging(W, D, t, W.now); out.push(h.length ? 'What he knows is coming: ' + h.join('; ') + '.' : 'Nobody waits for him.'); const did = W.log.filter((e) => e.who === me && (e.v ?? 0) >= 2 && e.m > (dayOf(W.now) - 2) * DAY).slice(-6); if (did.length) out.push('What he did lately:', ...did.map((e) => { t.at(e.m); return '  ' + t.say(e); })); return out.join('\n');
}
void owed;
