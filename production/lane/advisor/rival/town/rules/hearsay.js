// What somebody did not see reaches him by a mouth or not at all. Whoever was there and comes to stand where he stands, or has a telephone to
// him, mentions it; then, and not before, he thinks better or worse of the player for it, or is afraid of him. What nobody mentions within four days
// he never hears. (bonds.js sends here whatever a person cannot have felt at once.)
// Owns: nothing; it asks bonds.
import { minOf } from './time.js';
import { note, use, plan } from './record.js';
import { where, alive, asleep } from './people.js';
import { like, scare, tie } from './bonds.js';
export const RUN = { 'hearsay.comes': (W, D, a) => {
  const e = W.log[W.index[a.e]], p = a.p, me = D.roles.me; if (!e || !alive(W, p)) return; const w = where(W, D, p), feels = (why) => { if (a.by) like(W, p, a.by, why, true); if (a.fear) scare(W, D, p, a.fear, null, true); };
  if (!a.t && e.at && where(W, D, p, e.m).at === e.at && !asleep(W, D, p, e.m)) { feels(a.e); return; }
  const up = w.at && !w.kept && !asleep(W, D, p), l = [...new Set([e.who, e.to, ...(e.here ?? [])])].filter((q) => q && q !== p && (q === me || (D.people[q] && alive(W, q)))), at = (q) => (q === me ? W.me.where : where(W, D, q)), awake = (q) => (q === me ? !['asleep', 'in custody', 'laid up'].includes(W.me.where.act) : !at(q).kept && !asleep(W, D, q)), x = minOf(W.now);
  let who = up ? l.find((q) => at(q).at === w.at && awake(q)) : null, phone = false; if (up && !who && x > 540 && x < 1290) { who = l.find((q) => q !== me && tie(D, q, p) >= 0.25 && at(q).at && awake(q) && W.hasLine(W, D, q, at(q).at) && W.hasLine(W, D, p, w.at)); phone = !!who; }
  if (!who) { if (a.t < 32) plan(W, W.now + 170, 'hearsay.comes', { ...a, t: a.t + 1 }); else use(W, 'hearsay.never'); return; }
  const n = note(W, { r: 'hearsay.comes', k: 'mentions', who, to: p, at: at(who).at, n: { of: a.e, phone: phone || undefined }, b: [a.e], v: 0 }); use(W, phone ? 'hearsay.phone' : who === me ? 'hearsay.himself' : 'hearsay.comes'); feels(n); } };
